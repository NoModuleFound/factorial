// Terrain chunk meshes from the world generator, plus water. Each vertex carries splat weights for the
// textured ground layers (see terrainMaterial.js: grass, forest floor, rock, snow) and a tint colour.
import * as THREE from 'three';
import { fbm } from '../core/rng.js';
import { WATER_LEVEL, WORLD_HALF } from '../sim/worldgen.js';

export function buildTerrainChunk(gen, theme, cx, cy, size, material) {
  const dep = {};
  for (const k in theme.deposits) dep[k] = new THREE.Color(theme.deposits[k].color);
  const n = size + 1;
  const pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), spl = new Float32Array(n * n * 4);
  const c = new THREE.Color(), white = new THREE.Color(1, 1, 1);
  const x0 = cx * size, y0 = cy * size;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = x0 + i, y = y0 + j, k = (j * n + i) * 3, s4 = (j * n + i) * 4;
    const h = gen.height(x, y);
    pos[k] = x; pos[k + 1] = h; pos[k + 2] = y;
    const slope = Math.abs(gen.height(x + 1, y) - h) + Math.abs(gen.height(x, y + 1) - h);
    // Forest floor where trees stand close; meadow grass elsewhere (with some noise so edges are soft).
    let trees = 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (gen.tree(x + dx, y + dy)) trees++;
    let forest = Math.min(1, trees / 4 + (fbm(x / 6, y / 6, gen.seed + 37) - 0.5) * 0.6);
    let rock = Math.min(1, Math.max(0, slope - 0.6) * 1.2) + (h < WATER_LEVEL + 0.4 ? 0.7 : 0);
    const snow = Math.min(1, Math.max(0, gen.snowiness(x, y) * 1.3 - 0.1));
    c.copy(white);
    const d = gen.deposit(x, y) || gen.deposit(x - 1, y - 1);
    if (d) { rock = Math.max(rock, 0.85); forest *= 0.3; c.copy(dep[d.res]).lerp(white, 0.35).multiplyScalar(1.4); }
    forest = Math.max(0, forest);
    const grass = Math.max(0, 1 - forest - rock);
    spl[s4] = grass * (1 - snow); spl[s4 + 1] = forest * (1 - snow); spl[s4 + 2] = rock * (1 - snow * 0.6); spl[s4 + 3] = snow;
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
  g.setAttribute('aSplat', new THREE.BufferAttribute(spl, 4));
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
