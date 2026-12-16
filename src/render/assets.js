// Render assets loaded once at boot (before any chunk is built): scanned rock sets (CC0, Poly Haven,
// simplified to ~300-1000 triangles with gltf-transform). Each rock is recentred on its base and
// normalised to 1 m across so instance scales keep their old meaning. Missing files fall back to [].
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const ROCK_SETS = ['assets/rocks/rock_moss_set_01.glb', 'assets/rocks/rock_moss_set_02.glb'];

export async function loadRenderAssets() {
  const loader = new GLTFLoader();
  const rocks = [];
  const sets = await Promise.allSettled(ROCK_SETS.map((u) => loader.loadAsync(u)));
  for (const s of sets) {
    if (s.status !== 'fulfilled') { console.warn('rock set failed to load', s.reason); continue; }
    s.value.scene.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry.clone();
      g.computeBoundingBox();
      const b = g.boundingBox, size = b.getSize(new THREE.Vector3());
      const k = 1 / Math.max(size.x, size.z);
      g.translate(-(b.min.x + b.max.x) / 2, -b.min.y - size.y * 0.18, -(b.min.z + b.max.z) / 2);   // sink 18% into the ground
      g.scale(k, k, k);
      g.computeBoundingSphere();
      const m = o.material;
      m.roughness = 1; m.metalness = 0;
      rocks.push({ geometry: g, material: m });
    });
  }
  return { rocks };
}
