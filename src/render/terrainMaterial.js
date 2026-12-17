// Terrain material: four CC0 Poly Haven ground scans (meadow grass, forest floor, rock, snow) blended per
// vertex by `aSplat` weights, sampled in world space at two scales to hide tiling, with blended normal
// maps. The vertex colour stays as a tint (ore patches, shore). Lit by the scene HDRI like other materials.
import * as THREE from 'three';

const LAYERS = ['leafy_grass', 'forest_leaves_04', 'rock_ground', 'snow_02'];
const TILE = [3.5, 3.0, 4.0, 5.0];                // metres per texture repeat, per layer

export function createTerrainMaterial(anisotropy = 4) {
  const loader = new THREE.TextureLoader();
  const tex = (name, srgb) => {
    const t = loader.load('assets/terrain/' + name);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = anisotropy;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const diff = LAYERS.map((n) => tex(n + '_diff.jpg', true)), nor = LAYERS.map((n) => tex(n + '_nor.jpg', false));
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
  m.userData.textures = [...diff, ...nor];
  m.onBeforeCompile = (sh) => {
    for (let i = 0; i < 4; i++) { sh.uniforms['tD' + i] = { value: diff[i] }; sh.uniforms['tN' + i] = { value: nor[i] }; }
    sh.uniforms.uTile = { value: new THREE.Vector4(...TILE.map((t) => 1 / t)) };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aSplat;\nvarying vec4 vSplat;\nvarying vec3 vTW;\nvarying vec3 vTN;')
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
        vSplat = aSplat;
        vTW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vTN = normalize(mat3(modelMatrix) * objectNormal);`);
    const samplers = [0, 1, 2, 3].map((i) => `uniform sampler2D tD${i}; uniform sampler2D tN${i};`).join('\n');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        ${samplers}
        uniform vec4 uTile;
        varying vec4 vSplat; varying vec3 vTW; varying vec3 vTN;
        // Two scales (one rotated) per layer so the repeat does not show from the high camera.
        vec4 tri(sampler2D t, float k) {
          vec2 uv = vTW.xz * k;
          vec2 uv2 = mat2(0.8, -0.6, 0.6, 0.8) * vTW.xz * k * 0.37;
          return mix(texture2D(t, uv), texture2D(t, uv2), 0.35);
        }
        vec4 splatW() {
          vec4 w = max(vSplat, 0.0);
          return w / max(0.0001, w.x + w.y + w.z + w.w);
        }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        {
          vec4 w = splatW();
          vec3 c = tri(tD0, uTile.x).rgb * w.x + tri(tD1, uTile.y).rgb * w.y + tri(tD2, uTile.z).rgb * w.z + tri(tD3, uTile.w).rgb * w.w;
          diffuseColor.rgb *= c;
        }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          vec4 w = splatW();
          vec3 tn = (tri(tN0, uTile.x).xyz * w.x + tri(tN1, uTile.y).xyz * w.y + tri(tN2, uTile.z).xyz * w.z + tri(tN3, uTile.w).xyz * w.w) * 2.0 - 1.0;
          vec3 N = normalize(vTN);
          vec3 T = normalize(cross(vec3(0.0, 0.0, 1.0), N));     // world x along the slope (uv.x = world x)
          vec3 B = normalize(cross(N, T));                       // world z (uv.y = world z)
          vec3 nw = normalize(T * tn.x * 0.9 + B * tn.y * 0.9 + N * tn.z);
          normal = normalize((viewMatrix * vec4(nw, 0.0)).xyz);
        }`);
  };
  m.customProgramCacheKey = () => 'terrainSplat';
  return m;
}
