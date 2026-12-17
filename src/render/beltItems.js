// Draws every item on runners (and in arm hands) with one InstancedMesh, rewritten each frame.
// No allocations in the per-frame loop.
import * as THREE from 'three';
import { std } from './materials.js';

const DX = [1, 0, -1, 0], DZ = [0, 1, 0, -1];
const ITEM_Y = 0.27;

export class BeltItemView {
  constructor(scene, items) {
    this.scene = scene;
    this.colors = {};
    for (const k in items) this.colors[k] = new THREE.Color(items[k].color);
    const g = new THREE.BoxGeometry(0.24, 0.2, 0.24);
    g.translate(0, 0.1, 0);
    this.geo = g;
    this.mat = std({ color: 0xffffff, roughness: 0.6 });
    this.capacity = 0;
    this.grow(4096);
    this.m = new THREE.Matrix4();
    this.white = new THREE.Color(1, 1, 1);
    this.count = 0;
  }

  grow(n) {
    if (this.mesh) { this.scene.remove(this.mesh); this.mesh.dispose(); }
    this.capacity = n;
    this.mesh = new THREE.InstancedMesh(this.geo, this.mat, n);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.count = 0;
    this.scene.add(this.mesh);
  }

  /** @param belts BeltSystem.order  @param arms world.arms  @param focus camera focus  @param yOf entity -> base height */
  update(belts, arms, focus, yOf, radius = 60) {
    let n = 0;
    const arr = this.mesh.instanceMatrix.array, col = this.mesh.instanceColor.array;
    let needed = 0;
    for (const b of belts) needed += b.items.length;
    if (needed + arms.length > this.capacity) this.grow(Math.ceil((needed + arms.length) * 1.5));
    const fx = focus.x, fz = focus.z;
    for (let k = 0; k < belts.length; k++) {
      const b = belts[k];
      if (b.items.length === 0) continue;
      const cx = b.x + 0.5, cz = b.y + 0.5;
      if (Math.abs(cx - fx) > radius || Math.abs(cz - fz) > radius) continue;
      const y = yOf(b) + ITEM_Y;
      const ox = DX[b.dir], oz = DZ[b.dir];
      const curve = b.inDir !== b.dir;
      const ix = DX[b.inDir], iz = DZ[b.inDir];
      for (let i = 0; i < b.items.length; i++) {
        const it = b.items[i];
        const p = it.pos > 1 ? 1 : it.pos;
        let x, z;
        if (curve) {   // quadratic Bezier: entry edge -> centre (control) -> exit edge
          const ax = cx - ix * 0.5, az = cz - iz * 0.5, ex = cx + ox * 0.5, ez = cz + oz * 0.5;
          const u = 1 - p;
          x = u * u * ax + 2 * u * p * cx + p * p * ex;
          z = u * u * az + 2 * u * p * cz + p * p * ez;
        } else {
          x = cx + ox * (p - 0.5); z = cz + oz * (p - 0.5);
        }
        n = this.write(arr, col, n, x, y, z, it.item);
      }
    }
    for (const a of arms) {
      if (!a.hand) continue;
      const ang = Math.PI * (1 - 2 * Math.min(0.5, a.phase)) - a.dir * Math.PI / 2;
      const x = a.x + 0.5 + Math.cos(ang) * 0.9, z = a.y + 0.5 - Math.sin(ang) * 0.9;
      n = this.write(arr, col, n, x, yOf(a) + 0.42, z, a.hand);
    }
    this.mesh.count = n;
    this.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
  }

  write(arr, col, n, x, y, z, item) {
    const o = n * 16;
    arr[o] = 1; arr[o + 1] = 0; arr[o + 2] = 0; arr[o + 3] = 0;
    arr[o + 4] = 0; arr[o + 5] = 1; arr[o + 6] = 0; arr[o + 7] = 0;
    arr[o + 8] = 0; arr[o + 9] = 0; arr[o + 10] = 1; arr[o + 11] = 0;
    arr[o + 12] = x; arr[o + 13] = y; arr[o + 14] = z; arr[o + 15] = 1;
    const c = this.colors[item] || this.white;
    col[n * 3] = c.r; col[n * 3 + 1] = c.g; col[n * 3 + 2] = c.b;
    return n + 1;
  }

  dispose() { this.scene.remove(this.mesh); this.mesh.dispose(); this.geo.dispose(); this.mat.dispose(); }
}
