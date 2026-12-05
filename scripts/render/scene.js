// Estúdio de fotos de produto: renderiza uma peça por chamada e devolve PNG com fundo transparente.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { latheGeometry, glazeMaterial, throwingRings, boundsOf } from '/src/lib/lathe3d.js';

const SIZE = Number(new URLSearchParams(location.search).get('size') || 2000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(SIZE, SIZE);
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

const key = new THREE.DirectionalLight(0xfff1e0, 2.4);
key.position.set(-1.6, 5.2, 2.2);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.radius = 8;
key.shadow.bias = -0.0004;
Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.1, far: 12 });
scene.add(key);
const rim = new THREE.DirectionalLight(0xffc9a0, 1.1);
rim.position.set(2.5, 2, -2.5);
scene.add(rim);
scene.add(new THREE.HemisphereLight(0xfff4e8, 0x2a1a12, 0.35));

const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.38 }));
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 50);
const bump = throwingRings(7);
let mesh = null;
let wick = null;

window.renderPiece = function renderPiece({ shape, glaze, kind, view }) {
  if (mesh) {
    scene.remove(mesh);
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
  mesh = new THREE.Mesh(latheGeometry(shape, 1, 160), glazeMaterial(glaze, kind, bump));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.rotation.y = 0.6;
  scene.add(mesh);
  if (wick) { scene.remove(wick); wick = null; }
  if (kind === 'wax' && shape.hollow === false) {
    wick = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 12), new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.9 }));
    wick.position.y = shape.height / 100 + 0.035;
    scene.add(wick);
  }

  const { radius, height } = boundsOf(shape);
  const elev = view === 'b' ? 0.95 : 0.22;          // radianos acima do horizonte
  const target = new THREE.Vector3(0, height * (view === 'b' ? 0.35 : 0.48), 0);
  const span = view === 'b' ? Math.max(height * 1.05, radius * 2.5) : Math.max(height * 1.04, radius * 2.2);
  const dist = (span * 0.62) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.position.set(Math.sin(0.35) * Math.cos(elev) * dist, target.y + Math.sin(elev) * dist, Math.cos(0.35) * Math.cos(elev) * dist);
  camera.lookAt(target);
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/png');
};
window.ready = true;
