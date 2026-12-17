// Fit a loaded model (assets.js parts) to a building footprint: turn it so its long side follows the
// footprint's long side, scale it uniformly to fill ~92% of the footprint, centre it and stand it on y = 0.
import * as THREE from 'three';

const FILL = { crate: 1.0, post: 1.0 };          // per kind fill of the footprint (default 0.92)

/** @returns { parts: [{ geometry, material }], height } in building-local space (footprint centred). */
export function fitModel(model, kind, def) {
  const box = new THREE.Box3();
  for (const p of model.parts) box.union(p.geometry.boundingBox);
  const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
  const [w, h] = def.size;
  const turn = (size.x > size.z) !== (w > h) && w !== h;
  const sx = turn ? size.z : size.x, sz = turn ? size.x : size.z;
  const k = Math.min(w / sx, h / sz) * (FILL[kind] ?? 0.92);
  const m = new THREE.Matrix4().makeScale(k, k, k)
    .multiply(new THREE.Matrix4().makeRotationY(turn ? Math.PI / 2 : 0))
    .multiply(new THREE.Matrix4().makeTranslation(-c.x, -box.min.y, -c.z));
  const parts = model.parts.map((p) => {
    const g = p.geometry.clone().applyMatrix4(m);
    g.computeBoundingSphere();
    return { geometry: g, material: p.material };
  });
  return { parts, height: size.y * k };
}

/** Position-only merged copy of the parts (for the translucent placement ghost). */
export function ghostGeometry(parts) {
  const arrays = parts.map((p) => (p.geometry.index ? p.geometry.toNonIndexed() : p.geometry).attributes.position.array);
  const pos = new Float32Array(arrays.reduce((n, a) => n + a.length, 0));
  let o = 0;
  for (const a of arrays) { pos.set(a, o); o += a.length; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
