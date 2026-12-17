// Placement ghost: translucent copy of the building model, green when valid, red when blocked.
import * as THREE from 'three';
import { footprint } from '../sim/grid.js';
import { ghostGeometry } from './modelFit.js';

export class Ghost {
  constructor(scene, mats, models, fitted = () => null) {
    this.scene = scene; this.mats = mats; this.models = models; this.fitted = fitted;
    this.ghostGeos = new Map();
    this.group = new THREE.Group();
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), mats.ghostOk);
    this.arrow = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.45, 4), mats.ghostOk);
    this.arrow.rotation.z = -Math.PI / 2;
    this.pad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), mats.ghostOk);
    this.group.add(this.mesh, this.arrow, this.pad);
    this.group.visible = false;
    this.kind = null;
    scene.add(this.group);
  }

  geometryFor(kind, def) {
    const f = this.fitted(kind, def);
    if (f) {
      if (!this.ghostGeos.has(kind)) this.ghostGeos.set(kind, ghostGeometry(f.parts));
      return this.ghostGeos.get(kind);
    }
    const parts = { runner: 'runnerFrame', fast_runner: 'runnerFrame', arm: 'armBase', station: null };
    const name = kind in parts ? parts[kind] : kind;
    if (name && this.models[name]) return this.models[name];
    const [w, h] = def.size;
    const g = new THREE.BoxGeometry(w, 2.5, h); g.translate(0, 1.25, 0);
    return g;
  }

  /** Show the ghost for a building at tile (x, y) with dir; ok = placement valid. */
  show(kind, def, x, y, dir, baseY, ok) {
    if (this.kind !== kind) {
      this.mesh.geometry = this.geometryFor(kind, def);
      this.kind = kind;
    }
    const [w, h] = footprint(def.size, dir);
    this.group.position.set(x + w / 2, baseY + 0.02, y + h / 2);
    this.group.rotation.y = -dir * Math.PI / 2;
    this.pad.scale.set(def.size[0], 1, def.size[1]);
    this.arrow.position.set(def.size[0] / 2 + 0.2, 0.3, 0);
    const m = ok ? this.mats.ghostOk : this.mats.ghostBad;
    this.mesh.material = this.arrow.material = this.pad.material = m;
    this.group.visible = true;
  }

  hide() { this.group.visible = false; }
}
