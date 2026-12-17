// Model contact sheet (tools/preview_models.mjs): renders glTF files from the game's high camera angle.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

window.preview = async (urls, tile = 320) => {
  const cols = Math.min(4, urls.length), rows = Math.ceil(urls.length / cols);
  const out = document.createElement('canvas'); out.width = cols * tile; out.height = rows * tile;
  const g = out.getContext('2d');
  renderer.setSize(tile, tile, false);
  const info = [];
  for (let i = 0; i < urls.length; i++) {
    const gltf = await new GLTFLoader().loadAsync(urls[i]);
    const scene = new THREE.Scene(); scene.background = new THREE.Color('#b9b2a0');
    scene.add(new THREE.HemisphereLight('#ffffff', '#6a5a4a', 1.6));
    const sun = new THREE.DirectionalLight('#fff3e0', 2.2); sun.position.set(3, 6, 4); scene.add(sun);
    scene.add(gltf.scene);
    const box = new THREE.Box3().setFromObject(gltf.scene), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
    let tris = 0; gltf.scene.traverse((o) => { if (o.isMesh) tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; });
    info.push({ url: urls[i].split('/').pop(), size: s.toArray().map((v) => +v.toFixed(2)), tris });
    const r = s.length() * 0.62;
    const cam = new THREE.PerspectiveCamera(40, 1, 0.01, 100);
    cam.position.set(c.x + r * 0.5, c.y + r * 1.1, c.z + r * 1.2); cam.lookAt(c);
    renderer.render(scene, cam);
    g.drawImage(renderer.domElement, (i % cols) * tile, Math.floor(i / cols) * tile);
    g.fillStyle = '#000'; g.font = '14px sans-serif'; g.fillText(info[i].url + ' ' + tris, (i % cols) * tile + 6, Math.floor(i / cols) * tile + 18);
  }
  return { png: out.toDataURL('image/png'), info };
};
window.previewReady = true;
