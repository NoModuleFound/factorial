// Small geometry helpers: coloured primitives merged into one BufferGeometry (no addons needed).
import * as THREE from 'three';

/**
 * Surface class per base colour, read by the machine material (machineMaterial.js):
 * 0 painted / bare metal (rust detail), 1 wood planks, 2 brick, 3 stonework, 4 plain (glow, flames, lamps).
 */
const MAT_CLASS = {
  '#8a6236': 1, '#6b4e2e': 1, '#6d4a3a': 1, '#7a6a55': 1, '#a8743f': 1,
  '#9a5a3c': 2, '#b0583a': 2,
  '#8f8a80': 3, '#d8cdb5': 3, '#7d8f6a': 3,
  '#ff8a2a': 4, '#ffd35a': 4, '#ffffff': 4, '#ff9a3a': 4, '#f2c14e': 4,
};

/** Convert to non-indexed, paint a vertex colour and surface class (`mat`, default from the colour), apply a transform. */
export function part(geometry, color, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, mat } = {}) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz));
  g.applyMatrix4(m);
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const cls = mat ?? (typeof color === 'string' ? MAT_CLASS[color.toLowerCase()] ?? 0 : 0);
  g.setAttribute('aMat', new THREE.BufferAttribute(new Float32Array(n).fill(cls), 1));
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return g;
}

/** Merge non-indexed geometries that share position/normal/color/uv/aMat attributes. */
export function merge(parts) {
  const names = ['position', 'normal', 'color', 'uv', 'aMat'];
  let total = 0;
  for (const p of parts) total += p.attributes.position.count;
  const out = new THREE.BufferGeometry();
  for (const name of names) {
    const size = parts[0].attributes[name].itemSize;
    const arr = new Float32Array(total * size);
    let off = 0;
    for (const p of parts) { arr.set(p.attributes[name].array, off); off += p.attributes[name].array.length; }
    out.setAttribute(name, new THREE.BufferAttribute(arr, size));
  }
  out.computeBoundingSphere();
  return out;
}

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
export const cone = (r, h, seg = 7) => new THREE.ConeGeometry(r, h, seg);
export const ico = (r, detail = 0) => new THREE.IcosahedronGeometry(r, detail);
