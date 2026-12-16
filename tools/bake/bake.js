// Foliage card baker (runs in the browser via tools/bake_foliage.mjs). Renders parts of Poly Haven scans
// (CC0) with an orthographic camera into transparent PNGs: fir fronds (side view of a fir sapling) and
// leaf clusters (top-down patches of a scanned broadleaf canopy, recoloured to autumn).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const cache = new Map();
const load = (url) => { if (!cache.has(url)) cache.set(url, new GLTFLoader().loadAsync(url)); return cache.get(url); };

function lights(scene, dir) {
  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const d = new THREE.DirectionalLight(0xffffff, 1.6);
  d.position.copy(dir); scene.add(d);
}

/** Patch a material: optional world-sphere clip, autumn recolour and snow on camera-facing parts. */
function patch(mat, { clip = null, autumn = false, snow = 0 }) {
  mat = mat.clone();
  mat.side = THREE.DoubleSide;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uClip = { value: clip ? new THREE.Vector4(clip.x, clip.y, clip.z, clip.w) : new THREE.Vector4(0, 0, 0, 0) };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; uniform vec4 uClip;
      float h3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
      float vn(vec3 p) {            // smooth value noise, so clipped cluster edges are ragged but not blocky
        vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);
      }`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (uClip.w > 0.0) {
        vec3 d = vW - uClip.xyz; d.y *= 0.6;
        float n = vn(vW * 7.0) * 0.6 + vn(vW * 19.0) * 0.4;
        if (length(d) > uClip.w * (0.62 + 0.33 * n)) discard;
      }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      ${autumn ? `{
        float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        float k = h3(floor(vW * 14.0));
        vec3 a = k < 0.33 ? vec3(0.78, 0.2, 0.06) : k < 0.8 ? vec3(0.92, 0.45, 0.08) : vec3(0.95, 0.72, 0.16);
        if (k > 0.96) a = vec3(0.55, 0.6, 0.18);
        diffuseColor.rgb = a * clamp(lum * 3.2, 0.25, 1.25);
      }` : ''}`)
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      ${snow ? `{
        vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
        float s = smoothstep(${(0.75 - snow * 0.4).toFixed(2)}, 0.95, n.z + (h3(floor(vW * 30.0)) - 0.5) * 0.5);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.92, 0.94, 0.97), s * 0.9);
      }` : ''}`);
  };
  mat.customProgramCacheKey = () => JSON.stringify({ c: !!clip, autumn, snow });
  return mat;
}

/** Bleed colour into transparent pixels so mipmaps do not darken alpha-tested edges. */
function dilate(canvas) {
  const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
  const g = c.getContext('2d'); g.drawImage(canvas, 0, 0);
  const img = g.getImageData(0, 0, c.width, c.height), p = img.data, W = c.width, H = c.height;
  for (let it = 0; it < 12; it++) {
    const src = new Uint8ClampedArray(p);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (src[i + 3] > 0) continue;
      let r = 0, gg = 0, b = 0, n = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const j = (yy * W + xx) * 4;
        if (src[j + 3] > 0 || (src[j] | src[j + 1] | src[j + 2])) { r += src[j]; gg += src[j + 1]; b += src[j + 2]; n++; }
      }
      if (n) { p[i] = r / n; p[i + 1] = gg / n; p[i + 2] = b / n; }
    }
  }
  g.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}

/** Fir frond: side view of one sapling, its up axis drawn along +u (left = base, right = tip). */
async function frond({ url, node, w, h, snow }) {
  const gltf = await load(url);
  const scene = new THREE.Scene();
  const src = gltf.scene.getObjectByName(node);
  const obj = src.clone(true);
  obj.traverse((o) => { if (o.isMesh) o.material = patch(o.material, { snow: /twig/.test(o.material.name) ? snow : 0 }); });
  scene.add(obj);
  const box = new THREE.Box3().setFromObject(obj), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
  const half = Math.max(s.y / 2 / (w / h), Math.max(s.x, s.z) / 2) * 1.02;
  const cam = new THREE.OrthographicCamera(-half * (w / h), half * (w / h), half, -half, 0.01, 20);
  cam.position.set(c.x, c.y, c.z + 5); cam.up.set(-1, 0, 0); cam.lookAt(c);
  lights(scene, new THREE.Vector3(c.x, c.y + 2, c.z + 5));
  renderer.setSize(w, h, false);
  renderer.render(scene, cam);
  return dilate(renderer.domElement);
}

/** Leaf atlas: n x n top-down patches of the canopy, each clipped to a ragged sphere. */
async function leaves({ url, tile, n, radius, seed }) {
  const gltf = await load(url);
  const meshes = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
  const leafMesh = meshes.find((m) => /leaves/.test(m.material.name));
  const pos = leafMesh.geometry.attributes.position, top = new THREE.Box3().setFromObject(leafMesh);
  let s = seed; const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out = document.createElement('canvas'); out.width = out.height = tile * n;
  const g = out.getContext('2d');
  renderer.setSize(tile, tile, false);
  for (let k = 0; k < n * n; k++) {
    let p = new THREE.Vector3();
    for (let tries = 0; tries < 200; tries++) {        // a leaf vertex high in the crown
      p.fromBufferAttribute(pos, Math.floor(rand() * pos.count)).applyMatrix4(leafMesh.matrixWorld);
      if (p.y > top.min.y + (top.max.y - top.min.y) * 0.55) break;
    }
    const clip = new THREE.Vector4(p.x, p.y, p.z, radius);
    const scene = new THREE.Scene();
    for (const m of meshes) {
      if (/trunk/.test(m.material.name)) continue;
      const c = new THREE.Mesh(m.geometry, patch(m.material, { clip, autumn: m === leafMesh }));
      c.matrixAutoUpdate = false; c.matrix.copy(m.matrixWorld); scene.add(c);
    }
    const cam = new THREE.OrthographicCamera(-radius, radius, radius, -radius, 0.01, 20);
    cam.position.set(p.x, top.max.y + 2, p.z); cam.up.set(0, 0, -1); cam.lookAt(p.x, p.y, p.z);
    lights(scene, new THREE.Vector3(p.x + 0.5, top.max.y + 3, p.z + 0.3));
    renderer.render(scene, cam);
    g.drawImage(renderer.domElement, (k % n) * tile, Math.floor(k / n) * tile);
  }
  return dilate(out);
}

window.bake = async (job) => (job.kind === 'frond' ? frond(job) : leaves(job));
window.bakeReady = true;
