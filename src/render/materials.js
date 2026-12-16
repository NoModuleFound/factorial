// Shared materials. Created once per renderer and disposed together.
import * as THREE from 'three';
import { leafSprayTexture, needleTexture, barkTexture } from './textures.js';

export class Materials {
  constructor(theme) {
    const p = theme.palette;
    this.vertex = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.vertexFlat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    this.terrain = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.water = new THREE.MeshLambertMaterial({ color: p.water, transparent: true, opacity: 0.82 });
    const card = (map) => crownNormals(new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide, vertexColors: true }));
    this.leafAutumn = card(leafSprayTexture(7, [p.leafA, p.leafB, p.leafC, '#f0b54a']));
    this.leafPine = card(needleTexture(3, false));
    this.leafPineSnow = card(needleTexture(3, true));
    this.trunk = new THREE.MeshLambertMaterial({ map: barkTexture(5), vertexColors: true });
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

/**
 * Leaf cards carry crown-shaped normals; three.js would flip them on back faces of double-sided
 * materials, which makes half of every crown dark. Keep the authored normal on both faces.
 */
function crownNormals(m) {
  const chunk = THREE.ShaderChunk.normal_fragment_begin.replaceAll('normal *= faceDirection;', '');
  m.onBeforeCompile = (shader) => { shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', chunk); };
  m.customProgramCacheKey = () => 'crownNormals';
  return m;
}
