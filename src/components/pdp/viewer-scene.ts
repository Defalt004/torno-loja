// Visualizador 3D da PDP: a peça gira sozinha no torno; arrastar controla o giro.
import * as THREE from 'three';
import { latheGeometry, glazeMaterial, throwingRings, boundsOf } from '@/lib/lathe3d';
import type { Shape, Glaze } from '@/lib/types';

export class ViewerScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(28, 1, 0.05, 40);
  private mesh: THREE.Mesh | null = null;
  private rot = 0.6;
  private vel = 0;
  private dragging = false;
  private lastX = 0;
  private raf = 0;
  private ro: ResizeObserver;
  private bump: THREE.Texture | undefined;
  private shape: Shape;

  constructor(private canvas: HTMLCanvasElement, shape: Shape, light: boolean, private still: boolean) {
    this.shape = shape;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: light ? 'low-power' : 'default' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, light ? 1.25 : 2));
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.setClearColor(0, 0);
    const env = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#3a2a20');
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 16), new THREE.MeshBasicMaterial({ color: '#fff0dc' }));
    lamp.position.set(-3, 4, 3);
    lamp.scale.setScalar(1.6);
    envScene.add(lamp);
    this.scene.environment = env.fromScene(envScene, 0.04).texture;
    const key = new THREE.DirectionalLight(0xfff1e0, 2.2);
    key.position.set(-2, 4, 3);
    const rim = new THREE.DirectionalLight(0xe08a5f, 1.2);
    rim.position.set(3, 1.5, -2);
    this.scene.add(key, rim, new THREE.HemisphereLight(0xfff4e8, 0x1a100a, 0.5));
    this.bump = light ? undefined : throwingRings(5);

    canvas.addEventListener('pointerdown', this.down);
    window.addEventListener('pointermove', this.move);
    window.addEventListener('pointerup', this.up);
    canvas.addEventListener('keydown', this.key);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.resize();
    this.raf = requestAnimationFrame(this.loop);
  }

  setPiece(glaze: Glaze, kind: 'ceramic' | 'glass' | 'wax', scale: number) {
    if (this.mesh) { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); }
    this.mesh = new THREE.Mesh(latheGeometry(this.shape, scale, 128), glazeMaterial(glaze, kind, this.bump));
    const { height } = boundsOf(this.shape, 1.15);
    this.mesh.position.y = -height / 2;
    this.scene.add(this.mesh);
    const b = boundsOf(this.shape, 1.15);
    const span = Math.max(b.height, b.radius * 2.2);
    this.camera.position.set(0, span * 0.22, (span * 0.62) / Math.tan(THREE.MathUtils.degToRad(14)));
    this.camera.lookAt(0, 0, 0);
  }

  private down = (e: PointerEvent) => { this.dragging = true; this.lastX = e.clientX; this.canvas.setPointerCapture?.(e.pointerId); };
  private move = (e: PointerEvent) => {
    if (!this.dragging) return;
    const dx = e.clientX - this.lastX;
    this.lastX = e.clientX;
    this.rot += dx * 0.012;
    this.vel = dx * 0.012;
  };
  private up = () => { this.dragging = false; };
  private key = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { this.rot -= 0.25; e.preventDefault(); }
    if (e.key === 'ArrowRight') { this.rot += 0.25; e.preventDefault(); }
  };

  private resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    if (!this.dragging) {
      this.vel *= 0.94;
      this.rot += this.vel + (this.still ? 0 : 0.006);
    }
    if (this.mesh) this.mesh.rotation.y = this.rot;
    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.canvas.removeEventListener('pointerdown', this.down);
    window.removeEventListener('pointermove', this.move);
    window.removeEventListener('pointerup', this.up);
    this.canvas.removeEventListener('keydown', this.key);
    this.mesh?.geometry.dispose();
    this.renderer.dispose();
  }
}
