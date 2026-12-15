// Terrain chunk meshes from the world generator (vertex-coloured, autumn to snow), plus water.
import * as THREE from 'three';
import { fbm } from '../core/rng.js';
import { WATER_LEVEL, WORLD_HALF } from '../sim/worldgen.js';

export function buildTerrainChunk(gen, theme, cx, cy, size, material) {
  const p = theme.palette;
  const grassA = new THREE.Color(p.grassAutumn), grassB = new THREE.Color(p.grassAutumn2);
  const snow = new THREE.Color(p.snow), rock = new THREE.Color(p.rock);
  const dep = {};
  for (const k in theme.deposits) dep[k] = new THREE.Color(theme.deposits[k].color);
  const n = size + 1;
  const pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3);
  const c = new THREE.Color();
  const x0 = cx * size, y0 = cy * size;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = x0 + i, y = y0 + j, k = (j * n + i) * 3;
    const h = gen.height(x, y);
    pos[k] = x; pos[k + 1] = h; pos[k + 2] = y;
    const slope = Math.abs(gen.height(x + 1, y) - h) + Math.abs(gen.height(x, y + 1) - h);
    c.copy(grassA).lerp(grassB, fbm(x / 7, y / 7, gen.seed + 31));
    c.lerp(rock, Math.min(1, Math.max(0, slope - 0.7)));
    const d = gen.deposit(x, y) || gen.deposit(x - 1, y - 1);
    if (d) c.lerp(dep[d.res], 0.75);
    c.lerp(snow, Math.min(1, gen.snowiness(x, y) * 1.2));
    if (h < WATER_LEVEL + 0.3) c.lerp(rock, 0.5);
    col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b;
  }
  const idx = [];
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const a = j * n + i, b = a + 1, d = a + n, e = d + 1;
    idx.push(a, d, b, b, d, e);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  const mesh = new THREE.Mesh(g, material);
  mesh.receiveShadow = true;
  return mesh;
}

export function buildWater(material) {
  const g = new THREE.PlaneGeometry(WORLD_HALF * 2 + 200, WORLD_HALF * 2 + 200);
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, material);
  m.position.y = WATER_LEVEL - 0.15;
  m.renderOrder = 1;
  return m;
}

/** Bilinear terrain height for continuous world (x, z), matching the mesh. */
export function surfaceHeight(gen, x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi;
  const a = gen.height(xi, zi), b = gen.height(xi + 1, zi), c = gen.height(xi, zi + 1), d = gen.height(xi + 1, zi + 1);
  // matches triangle split (a, d, b) / (b, d, e)
  if (fx + fz <= 1) return a + (b - a) * fx + (c - a) * fz;
  return d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
}
