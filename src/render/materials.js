// Shared materials. Created once per renderer and disposed together.
import * as THREE from 'three';
import { leafCardTexture } from './textures.js';

export class Materials {
  constructor(theme) {
    const p = theme.palette;
    this.vertex = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.vertexFlat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    this.terrain = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.water = new THREE.MeshLambertMaterial({ color: p.water, transparent: true, opacity: 0.82 });
    this.leafAutumn = new THREE.MeshLambertMaterial({
      map: leafCardTexture(7, [p.leafA, p.leafB, p.leafC, '#f0b54a']), alphaTest: 0.5, side: THREE.DoubleSide,
    });
    this.leafPine = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    this.trunk = new THREE.MeshLambertMaterial({ color: p.trunk });
    this.rock = new THREE.MeshLambertMaterial({ color: p.rock, flatShading: true });
    this.ore = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });   // tinted per instance
    this.ghostOk = new THREE.MeshBasicMaterial({ color: 0x66ff88, transparent: true, opacity: 0.45, depthWrite: false });
    this.ghostBad = new THREE.MeshBasicMaterial({ color: 0xff5544, transparent: true, opacity: 0.45, depthWrite: false });
    this.item = new THREE.MeshLambertMaterial({ color: 0xffffff });
  }

  dispose() {
    for (const k in this) if (this[k] && this[k].dispose) { if (this[k].map) this[k].map.dispose(); this[k].dispose(); }
  }
}
