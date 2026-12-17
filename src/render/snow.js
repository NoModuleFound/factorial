// Falling snow particles around the camera focus; density follows the sim snowfall (read only).
import * as THREE from 'three';
import { flakeTexture } from './textures.js';

const N = 1800, R = 30, H = 22;

export class Snowfall {
  constructor(scene) {
    const pos = new Float32Array(N * 3);
    this.speed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() * 2 - 1) * R; pos[i * 3 + 1] = Math.random() * H; pos[i * 3 + 2] = (Math.random() * 2 - 1) * R;
      this.speed[i] = 1.2 + Math.random() * 1.3;
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.mat = new THREE.PointsMaterial({ size: 0.18, map: flakeTexture(), transparent: true, depthWrite: false, opacity: 0.9 });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }

  update(dt, focus, amount, wind) {
    this.points.visible = amount > 0.02;
    if (!this.points.visible) return;
    this.geo.setDrawRange(0, Math.floor(N * Math.min(1, amount)));
    const p = this.geo.attributes.position.array;
    for (let i = 0; i < N; i++) {
      const k = i * 3;
      p[k + 1] -= this.speed[i] * dt;
      p[k] += wind * 2.5 * dt;
      if (p[k + 1] < 0) p[k + 1] += H;
      if (p[k] > R) p[k] -= 2 * R;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.points.position.set(focus.x, focus.y - 2, focus.z);
  }
}
