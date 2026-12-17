// Low-poly player character (original): body, head, knit hat, scarf, backpack. Walk-cycle animation.
import * as THREE from 'three';
import { part, merge, box, cyl, ico, cone } from '../render/geom.js';

export class PlayerModel {
  constructor(scene, material) {
    this.group = new THREE.Group();
    const body = merge([
      part(cyl(0.2, 0.24, 0.7, 8), '#3d5a6b', { y: 1.05 }),
      part(box(0.36, 0.42, 0.18), '#7a5a32', { y: 1.08, z: -0.2 }),
      part(cyl(0.2, 0.2, 0.12, 8), '#c4453a', { y: 1.42 }),
      part(ico(0.17, 1), '#e0b48c', { y: 1.64 }),
      part(cone(0.18, 0.28, 8), '#c4453a', { y: 1.86 }),
      part(ico(0.05, 0), '#f2e8d0', { y: 2.0 }),
      part(box(0.1, 0.08, 0.05), '#2a2018', { y: 1.66, z: 0.15 }),
    ]);
    this.body = new THREE.Mesh(body, material);
    const leg = () => new THREE.Mesh(merge([part(box(0.13, 0.62, 0.15), '#2f3a40', { y: -0.31 }), part(box(0.15, 0.1, 0.24), '#2a2018', { y: -0.62, z: 0.04 })]), material);
    const arm = () => new THREE.Mesh(merge([part(box(0.1, 0.55, 0.12), '#3d5a6b', { y: -0.27 })]), material);
    this.legL = leg(); this.legR = leg(); this.armL = arm(); this.armR = arm();
    this.legL.position.set(-0.1, 0.72, 0); this.legR.position.set(0.1, 0.72, 0);
    this.armL.position.set(-0.27, 1.36, 0); this.armR.position.set(0.27, 1.36, 0);
    this.group.add(this.body, this.legL, this.legR, this.armL, this.armR);
    this.group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.userData.noDither = true; } });
    this.phase = 0;
    scene.add(this.group);
  }

  update(dt, x, y, z, facing, speed, busy) {
    this.group.position.set(x, y, z);
    const cur = this.group.rotation.y;
    let d = facing - cur;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.group.rotation.y = cur + d * Math.min(1, dt * 12);
    this.phase += dt * Math.min(speed, 9) * 1.9;
    const swing = speed > 0.3 ? Math.sin(this.phase) * Math.min(0.7, speed / 8) : 0;
    this.legL.rotation.x = swing; this.legR.rotation.x = -swing;
    this.armL.rotation.x = -swing * 0.8;
    this.armR.rotation.x = busy ? -1.2 + Math.sin(this.phase * 3 + performance.now() / 90) * 0.5 : swing * 0.8;
    this.body.position.y = speed > 0.3 ? Math.abs(Math.sin(this.phase)) * 0.04 : 0;
  }
}
