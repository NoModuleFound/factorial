// Render assets loaded once at boot (before any chunk is built), all CC0 from Poly Haven:
// - rocks: scanned rock sets (simplified to ~300-1000 triangles), recentred on their base and normalised
//   to 1 m across so instance scales keep their old meaning;
// - models: machines and props built by tools/build_models.mjs (assets/models/*.glb), as parts
//   { geometry, material } with node transforms baked in. BuildingView fits them to footprints.
// Missing files fall back to empty lists: the game then uses its primitive models.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const ROCK_SETS = ['assets/rocks/rock_moss_set_01.glb', 'assets/rocks/rock_moss_set_02.glb'];
export const MODEL_NAMES = ['peat_engine', 'crate', 'brazier', 'drill', 'bench', 'post',
  'prop_barrel', 'prop_propane', 'prop_jerrycan', 'prop_tyre', 'part_searchlight', 'part_cabinet'];

async function loadModels(loader) {
  const models = {};
  const res = await Promise.allSettled(MODEL_NAMES.map((n) => loader.loadAsync(`assets/models/${n}.glb`)));
  res.forEach((r, i) => {
    if (r.status !== 'fulfilled') { console.warn('model failed to load', MODEL_NAMES[i], r.reason); return; }
    const parts = [];
    r.value.scene.updateMatrixWorld(true);
    r.value.scene.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
      g.computeBoundingBox(); g.computeBoundingSphere();
      parts.push({ geometry: g, material: o.material });
    });
    models[MODEL_NAMES[i]] = { parts };
  });
  return models;
}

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
  const models = await loadModels(loader);
  return { rocks, models };
}
