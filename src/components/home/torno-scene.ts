// Cena do hero: o perfil se desenha, gira no torno, recebe esmalte e assenta. Só desenha o estado de actsAt().
import * as THREE from 'three';
import { latheGeometry, lathePoints, glazeMaterial, throwingRings, boundsOf } from '@/lib/lathe3d';
import { actsAt, revolveIndexCount } from '@/lib/acts';
import type { Shape, Glaze } from '@/lib/types';

const WET_CLAY = new THREE.Color('#6b4535');

export class TornoScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(30, 1, 0.05, 40);
  private mesh: THREE.Mesh;
  private wire: THREE.Mesh;
  private line: THREE.Line;
  private axis: THREE.Line;
  private group = new THREE.Group();
  private mat: THREE.MeshPhysicalMaterial;
  private glazeColor: THREE.Color;
  private points: number;
  private segments: number;
  private lineCount: number;
  private state = actsAt(0);
  private idle = 0;
  private raf = 0;
  private dirty = true;
  private ro: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement, shape: Shape, glaze: Glaze, light: boolean) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !light, alpha: true, powerPreference: light ? 'low-power' : 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, light ? 1.25 : 2));
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.setClearColor(0, 0);

    const env = new THREE.PMREMGenerator(this.renderer);
    // ambiente simples: céu quente + chão escuro, sem arquivos externos
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#3a2a20');
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 16), new THREE.MeshBasicMaterial({ color: '#fff0dc' }));
    lamp.position.set(-3, 4, 3);
    lamp.scale.setScalar(1.6);
    envScene.add(lamp);
    this.scene.environment = env.fromScene(envScene, 0.04).texture;

    const key = new THREE.DirectionalLight(0xfff1e0, 2.2);
    key.position.set(-2, 4, 3);
    this.scene.add(key, new THREE.HemisphereLight(0xfff4e8, 0x1a100a, 0.5));
    const rim = new THREE.DirectionalLight(0xe08a5f, 1.6);
    rim.position.set(3, 1.5, -2);
    this.scene.add(rim);

    this.segments = light ? 72 : 128;
    const geo = latheGeometry(shape, 1, this.segments);
    this.points = lathePoints(shape, 1).length;
    this.mat = glazeMaterial(glaze, 'ceramic', light ? undefined : throwingRings(3)) as THREE.MeshPhysicalMaterial;
    this.glazeColor = new THREE.Color(glaze.light);
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#f0e6da', wireframe: true, transparent: true, opacity: 0.16 }));

    // perfil (meia silhueta) desenhado em 3D
    const prof = lathePoints({ ...shape, hollow: false }, 1).slice(1, -2).map((v) => new THREE.Vector3(v.x, v.y, 0));
    this.lineCount = prof.length;
    this.line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(prof), new THREE.LineBasicMaterial({ color: '#e08a5f' }));
    const { height } = boundsOf(shape);
    const axisGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -0.1, 0), new THREE.Vector3(0, height + 0.2, 0)]);
    this.axis = new THREE.Line(axisGeo, new THREE.LineDashedMaterial({ color: '#a89b8c', dashSize: 0.04, gapSize: 0.04, transparent: true, opacity: 0.6 }));
    this.axis.computeLineDistances();

    this.group.add(this.mesh, this.wire, this.line, this.axis);
    this.group.position.y = -height / 2;
    this.scene.add(this.group);

    const dist = (Math.max(height, boundsOf(shape).radius * 2.2) * 0.62) / Math.tan(THREE.MathUtils.degToRad(15)) * 1.15;
    this.camera.position.set(0, height * 0.18, dist);
    this.camera.lookAt(0, 0, 0);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.resize();
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }

  set(p: number) {
    this.state = actsAt(p);
    this.dirty = true;
  }

  private resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  private loop(t: number) {
    this.raf = requestAnimationFrame(this.loop);
    const s = this.state;
    const idle = s.settle > 0.99 ? (t / 1000) * 0.25 : 0;
    if (!this.dirty && idle === this.idle) return;
    this.idle = idle;
    this.dirty = false;

    const count = revolveIndexCount(this.segments, this.points, s.revolve);
    this.mesh.geometry.setDrawRange(0, count);
    this.mesh.visible = count > 0;
    this.wire.visible = count > 0 && s.wire > 0.02;
    (this.wire.material as THREE.MeshBasicMaterial).opacity = 0.16 * s.wire;
    this.line.geometry.setDrawRange(0, Math.max(2, Math.round(this.lineCount * s.draw)));
    this.line.visible = s.draw > 0.01 && s.glaze < 0.98;
    (this.axis.material as THREE.LineDashedMaterial).opacity = 0.6 * (1 - s.settle);
    this.mat.color.copy(WET_CLAY).lerp(this.glazeColor, s.glaze);
    this.mat.roughness = 0.75 - 0.43 * s.glaze;
    this.mat.clearcoat = 0.7 * s.glaze;
    this.group.rotation.y = s.spin + idle;
    this.group.position.x = 0;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.mesh.geometry.dispose();
    this.mat.dispose();
    this.renderer.dispose();
  }
}
