// Shared materials. Created once per renderer and disposed together.
import * as THREE from 'three';
import { createTerrainMaterial } from './terrainMaterial.js';
import { machineMaterial } from './machineMaterial.js';

const loader = new THREE.TextureLoader();
/** Tiling scanned texture (bark), colour or normal map. */
function tileMap(path, srgb) {
  const t = loader.load(path);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Baked foliage card (tools/bake_foliage.mjs, from CC0 Poly Haven scans). */
function cardMap(name) {
  const t = loader.load('assets/foliage/' + name);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Physically based material with outdoor defaults (rough, non-metal); lit by the HDRI environment. */
export function std(opts = {}) {
  return new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...opts });
}

export class Materials {
  constructor(theme) {
    const p = theme.palette;
    this.vertex = std({ vertexColors: true });
    this.vertexFlat = machineMaterial();
    this.terrain = createTerrainMaterial();
    this.water = std({ color: p.water, transparent: true, opacity: 0.85, roughness: 0.12 });
    const card = (map) => crownNormals(std({ map, alphaTest: 0.5, side: THREE.DoubleSide, vertexColors: true, roughness: 0.8 }));
    this.leafAutumn = card(cardMap('autumn_leaves.png'));
    this.leafPine = card(cardMap('fir_frond.png'));
    this.leafPineSnow = card(cardMap('fir_frond_snow.png'));
    // The bakes carry their own shading; colour scales fine-tune them under the HDRI light.
    this.leafAutumn.color.setScalar(1.0); this.leafPine.color.setScalar(1.05); this.leafPineSnow.color.setScalar(0.95);
    const bark = (name) => std({ map: tileMap(`assets/bark/${name}_diff.jpg`, true), normalMap: tileMap(`assets/bark/${name}_nor.jpg`, false), vertexColors: true });
    this.trunk = bark('bark_brown_02');
    this.trunkPine = bark('pine_bark');
    this.rock = std({ color: p.rock, flatShading: true });
    this.ore = std({ color: 0xffffff, flatShading: true, roughness: 0.6 });   // tinted per instance
    this.ghostOk = new THREE.MeshBasicMaterial({ color: 0x66ff88, transparent: true, opacity: 0.45, depthWrite: false });
    this.ghostBad = new THREE.MeshBasicMaterial({ color: 0xff5544, transparent: true, opacity: 0.45, depthWrite: false });
    this.item = std({ color: 0xffffff, roughness: 0.6 });
  }

  dispose() {
    for (const k in this) if (this[k] && this[k].dispose) {
      if (this[k].map) this[k].map.dispose();
      if (this[k].normalMap) this[k].normalMap.dispose();
      for (const t of this[k].userData?.textures || []) t.dispose();
      this[k].dispose();
    }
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
