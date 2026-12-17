// Growable InstancedMesh pool with O(1) add/remove (swap-remove) keyed by entity id.
import * as THREE from 'three';

export class InstancePool {
  constructor(scene, geometry, material, { capacity = 64, shadows = true, colors = false } = {}) {
    this.scene = scene; this.geometry = geometry; this.material = material;
    this.shadows = shadows; this.colors = colors;
    this.ids = [];                    // index -> id
    this.index = new Map();           // id -> index
    this.make(capacity);
  }

  make(capacity) {
    const old = this.mesh;
    const mesh = new THREE.InstancedMesh(this.geometry, this.material, capacity);
    mesh.castShadow = this.shadows; mesh.receiveShadow = true;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;       // instances span the map; per-chunk culling is not worth it here
    if (this.colors) mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 3).fill(1), 3);
    if (old) {
      mesh.instanceMatrix.array.set(old.instanceMatrix.array.subarray(0, old.count * 16));
      if (this.colors) mesh.instanceColor.array.set(old.instanceColor.array.subarray(0, old.count * 3));
      mesh.count = old.count;
      this.scene.remove(old); old.dispose();
    } else mesh.count = 0;
    this.mesh = mesh;
    this.scene.add(mesh);
  }

  add(id, matrix) {
    if (this.mesh.count >= this.mesh.instanceMatrix.count) this.make(this.mesh.instanceMatrix.count * 2);
    const i = this.mesh.count++;
    this.ids[i] = id; this.index.set(id, i);
    this.mesh.setMatrixAt(i, matrix);
    this.mesh.instanceMatrix.needsUpdate = true;
    return i;
  }

  remove(id) {
    const i = this.index.get(id);
    if (i === undefined) return;
    const last = --this.mesh.count;
    if (i !== last) {
      const m = new THREE.Matrix4();
      this.mesh.getMatrixAt(last, m); this.mesh.setMatrixAt(i, m);
      if (this.colors) { const c = new THREE.Color(); this.mesh.getColorAt(last, c); this.mesh.setColorAt(i, c); }
      const moved = this.ids[last];
      this.ids[i] = moved; this.index.set(moved, i);
    }
    this.ids.length = last;
    this.index.delete(id);
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  set(id, matrix) {
    const i = this.index.get(id);
    if (i !== undefined) this.mesh.setMatrixAt(i, matrix);
  }

  setColor(id, color) {
    const i = this.index.get(id);
    if (i !== undefined) this.mesh.setColorAt(i, color);
  }

  commit() {
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.colors && this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  dispose() { this.scene.remove(this.mesh); this.mesh.dispose(); }
}
