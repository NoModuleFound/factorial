// Material for machines and the Field Station: the low-poly models keep their shapes and colours, and
// each part gets a CC0 Poly Haven scan by its surface class (`aMat`, set in geom.part): painted metal
// with rust/grime detail, wood planks, brick, stonework, or plain. Textures are projected on three axes
// in model space (the models have no UVs), with matching normal maps.
import * as THREE from 'three';

const SETS = ['rust_coarse_01', 'planks_brown_10', 'castle_brick_02_red', 'castle_wall_slates'];
const SCALE = [0.9, 0.55, 0.8, 0.6];              // texture repeats per metre, per class
const ROUGH = [0.6, 0.85, 0.9, 0.92, 0.7];
const METAL = [0.25, 0, 0, 0, 0];

let shared = null;
function textures() {
  if (shared) return shared;
  const loader = new THREE.TextureLoader();
  const tex = (n, srgb) => {
    const t = loader.load('assets/materials/' + n);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  shared = { diff: SETS.map((n) => tex(n + '_diff.jpg', true)), nor: SETS.map((n) => tex(n + '_nor.jpg', false)) };
  return shared;
}

/** A new machine material (each call compiles to the same program; textures are shared). */
export function machineMaterial() {
  const { diff, nor } = textures();
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1, metalness: 0 });
  m.onBeforeCompile = (sh) => {
    for (let i = 0; i < 4; i++) { sh.uniforms['mD' + i] = { value: diff[i] }; sh.uniforms['mN' + i] = { value: nor[i] }; }
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aMat;\nvarying float vMat;\nvarying vec3 vLP;\nvarying vec3 vLN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat = aMat; vLP = position; vLN = normal;');
    const S = SCALE.map((v) => v.toFixed(2)), R = ROUGH.map((v) => v.toFixed(2)), M = METAL.map((v) => v.toFixed(2));
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D mD0, mD1, mD2, mD3, mN0, mN1, mN2, mN3;
        varying float vMat; varying vec3 vLP; varying vec3 vLN;
        // Box-projected sample: pick the face axis from the model-space normal (flat parts = one axis).
        vec2 boxUV(float k) {
          vec3 a = abs(vLN);
          return (a.y > a.x && a.y > a.z ? vLP.xz : a.x > a.z ? vLP.zy : vLP.xy) * k;
        }
        vec4 sampleCls(int c, bool normal) {
          if (c == 0) return normal ? texture2D(mN0, boxUV(${S[0]})) : texture2D(mD0, boxUV(${S[0]}));
          if (c == 1) return normal ? texture2D(mN1, boxUV(${S[1]})) : texture2D(mD1, boxUV(${S[1]}));
          if (c == 2) return normal ? texture2D(mN2, boxUV(${S[2]})) : texture2D(mD2, boxUV(${S[2]}));
          return normal ? texture2D(mN3, boxUV(${S[3]})) : texture2D(mD3, boxUV(${S[3]}));
        }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        int cls = int(vMat + 0.5);
        if (cls == 0) {                      // keep the paint colour, add rust and grime from the scan
          vec3 t = sampleCls(0, false).rgb;
          float l = dot(t, vec3(0.3, 0.59, 0.11));
          diffuseColor.rgb = mix(diffuseColor.rgb * (0.55 + l * 0.9), t * 0.9, smoothstep(0.32, 0.18, l) * 0.6);
        } else if (cls < 4) {                // wood / brick / stone: the scan, tinted slightly by the part colour
          vec3 t = sampleCls(cls, false).rgb;
          diffuseColor.rgb = t * mix(vec3(1.0), diffuseColor.rgb / max(vec3(0.05), vec3(dot(diffuseColor.rgb, vec3(0.333)))), 0.25);
        }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = cls == 0 ? ${R[0]} : cls == 1 ? ${R[1]} : cls == 2 ? ${R[2]} : cls == 3 ? ${R[3]} : ${R[4]};`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = cls == 0 ? ${M[0]} : 0.0;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if (cls < 4) {                       // perturb the flat face normal with the scan's normal map
          vec3 tn = sampleCls(cls, true).xyz * 2.0 - 1.0;
          vec3 n0 = normal;
          vec3 t0 = normalize(cross(abs(n0.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), n0));
          vec3 b0 = cross(n0, t0);
          normal = normalize(t0 * tn.x * 0.8 + b0 * tn.y * 0.8 + n0 * tn.z);
        }`);
  };
  m.customProgramCacheKey = () => 'machineMat';
  return m;
}
