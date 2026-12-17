// Streams terrain + foliage chunks around the camera focus; only nearby chunks exist.
import * as THREE from 'three';
import { buildTerrainChunk, surfaceHeight } from './terrain.js';
import { buildChunkFoliage, buildFoliageGeometries, hideTree, hideProps } from './foliage.js';
import { WORLD_HALF } from '../sim/worldgen.js';

export class ChunkView {
  constructor({ scene, world, gen, theme, mats, size, radius = 2, low = false, assets = { rocks: [] }, events }) {
    Object.assign(this, { scene, world, gen, theme, mats, size, radius });
    this.geos = buildFoliageGeometries(theme, low, assets);
    this.chunks = new Map();            // "cx,cy" -> { group, foliage }
    this.listeners = { add: [], remove: [] };
    this.heightAt = (x, z) => surfaceHeight(gen, x, z);
    const offs = [events.on('tree:fell', ({ x, y }) => this.onFell(x, y)), events.on('entity:add', (e) => this.onBuild(e))];
    this.unsub = () => offs.forEach((u) => u());
    this.maxPerFrame = 2;
  }

  /** Subscribe to chunk build/dispose (OcclusionDither registers foliage this way). */
  on(kind, fn) { this.listeners[kind].push(fn); }

  chunkOf(x, z) { return [Math.floor(x / this.size), Math.floor(z / this.size)]; }

  update(focus) {
    const [fx, fy] = this.chunkOf(focus.x, focus.z);
    const lim = WORLD_HALF / this.size;
    let built = 0;
    const want = [];
    for (let dy = -this.radius; dy <= this.radius; dy++) for (let dx = -this.radius; dx <= this.radius; dx++) {
      const cx = fx + dx, cy = fy + dy;
      if (cx < -lim || cy < -lim || cx >= lim || cy >= lim) continue;
      want.push([cx, cy, dx * dx + dy * dy]);
    }
    want.sort((a, b) => a[2] - b[2]);
    for (const [cx, cy] of want) {
      const k = cx + ',' + cy;
      if (this.chunks.has(k)) continue;
      if (built++ >= this.maxPerFrame) break;
      this.build(cx, cy, k);
    }
    for (const [k, c] of this.chunks) {
      if (Math.max(Math.abs(c.cx - fx), Math.abs(c.cy - fy)) > this.radius + 1) this.dispose(k, c);
    }
  }

  build(cx, cy, k) {
    const group = new THREE.Group();
    group.add(buildTerrainChunk(this.gen, this.theme, cx, cy, this.size, this.mats.terrain));
    const foliage = buildChunkFoliage(this.world, this.gen, this.geos, this.mats, cx, cy, this.size, this.heightAt);
    group.add(foliage.group);
    this.scene.add(group);
    const c = { cx, cy, group, foliage };
    this.chunks.set(k, c);
    for (const fn of this.listeners.add) fn(c);
  }

  dispose(k, c) {
    for (const fn of this.listeners.remove) fn(c);
    this.scene.remove(c.group);
    c.group.traverse((o) => {
      if (o.isMesh && o.geometry) {
        if (o.isInstancedMesh) disposeOwnAttributes(o); else o.geometry.dispose();
      }
    });
    this.chunks.delete(k);
  }

  onFell(x, y) {
    const [cx, cy] = this.chunkOf(x, y);
    const c = this.chunks.get(cx + ',' + cy);
    const rec = c && c.foliage.byTile.get(x + ',' + y);
    if (rec) hideTree(rec, c.foliage.meshes);
  }

  /** Hide rocks and ore stones under a new building (rocks also one tile around it: they are wide). */
  onBuild(e) {
    for (let y = e.y - 1; y < e.y + e.h + 1; y++) for (let x = e.x - 1; x < e.x + e.w + 1; x++) {
      const [cx, cy] = this.chunkOf(x, y);
      const c = this.chunks.get(cx + ',' + cy);
      if (!c) continue;
      const inside = x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h;
      hideProps(c.foliage.props, x, y, inside ? 0 : 1);
    }
  }

  /** All tree records of loaded chunks near a point (for occlusion and collision). */
  treesNear(x, z, r, out) {
    out.length = 0;
    const [x0, y0] = this.chunkOf(x - r, z - r), [x1, y1] = this.chunkOf(x + r, z + r);
    for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
      const c = this.chunks.get(cx + ',' + cy);
      if (!c) continue;
      for (const t of c.foliage.trees) if (!t.felled && Math.abs(t.x - x) < r && Math.abs(t.z - z) < r) out.push(t);
    }
    return out;
  }

  disposeAll() { for (const [k, c] of this.chunks) this.dispose(k, c); this.unsub(); }
}

/**
 * Free a foliage mesh's own GPU data (aFade + instance matrices) but not the vertex data it shares
 * with every other chunk: three.js frees every attribute still on a geometry when it is disposed,
 * so the shared ones are detached first.
 */
function disposeOwnAttributes(mesh) {
  const g = mesh.geometry;
  const own = g.attributes.aFade;
  if (!own) { mesh.dispose(); return; }       // geometry fully shared (rocks): nothing of its own to free
  g.attributes = { aFade: own };
  g.index = null;
  g.dispose();
  mesh.dispose();
}
