// Build game models from CC0 Poly Haven assets in .cache/polyhaven (see tools/polyhaven.mjs):
// keep the chosen nodes, assemble kits (cable post), simplify to a triangle budget, resize textures to 512,
// write assets/models/<name>.glb. Needs gltf-transform locally (dev only, not a game dependency):
//   npm i --prefix /tmp/gt @gltf-transform/cli   then   GT=/tmp/gt/node_modules node tools/build_models.mjs
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire((process.env.GT || './node_modules') + '/');
const { NodeIO, getBounds } = require('@gltf-transform/core');
const { ALL_EXTENSIONS } = require('@gltf-transform/extensions');
const { simplify, weld, prune, dedup, textureCompress, join, flatten } = require('@gltf-transform/functions');
const { MeshoptSimplifier } = require('meshoptimizer');
const sharp = require('sharp');

const root = new URL('..', import.meta.url).pathname;
const src = (id) => `${root}.cache/polyhaven/${id}/${id}_1k.gltf`;
// name: game model; id: Poly Haven asset; keep: node names (regex) to keep; tris: triangle budget.
const MODELS = [
  { name: 'peat_engine', id: 'portable_generator', tris: 3500 },
  { name: 'crate', id: 'old_military_crate', keep: /_a$/, tris: 2200 },
  { name: 'brazier', id: 'barrel_stove', tris: 1600 },
  { name: 'drill', id: 'old_drill_press', keep: /^old_drill_press$/, tris: 3000 },
  { name: 'bench', id: 'tool_cart', tris: 3500 },
  { name: 'post', id: 'modular_electricity_poles', keep: /^(pole_small|support_large_02|insulator_0[123])$/, tris: 1800, assemble: 'post' },
  { name: 'prop_barrel', id: 'Barrel_01', tris: 900 },
  { name: 'prop_propane', id: 'propane_tank', tris: 900 },
  { name: 'prop_jerrycan', id: 'metal_jerrycan_green', tris: 900 },
  { name: 'prop_tyre', id: 'old_tyre', tris: 900 },
  { name: 'part_searchlight', id: 'portable_searchlight', tris: 1500 },
  { name: 'part_cabinet', id: 'utility_box_01', tris: 1200 },
];

/** Cable post: pole at the origin, crossarm near its top, three insulators along the crossarm. */
function assemblePost(doc) {
  const nodes = doc.getRoot().listNodes();
  const by = (n) => nodes.find((x) => x.getName() === n);
  const pole = by('pole_small'), arm = by('support_large_02');
  pole.setTranslation([0, 0, 0]);
  const top = getBounds(pole).max[1];
  arm.setTranslation([0, 0, 0]);
  const ab = getBounds(arm);
  arm.setTranslation([-(ab.min[0] + ab.max[0]) / 2, top - 0.45 - ab.min[1], -(ab.min[2] + ab.max[2]) / 2]);
  const armTop = getBounds(arm).max[1], half = (ab.max[0] - ab.min[0]) / 2;
  ['insulator_01', 'insulator_02', 'insulator_03'].forEach((n, i) => {
    const ins = by(n); ins.setTranslation([0, 0, 0]);
    const b = getBounds(ins);
    ins.setTranslation([(i - 1) * half * 0.75 - (b.min[0] + b.max[0]) / 2, armTop - b.min[1], -(b.min[2] + b.max[2]) / 2]);
  });
}

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
await MeshoptSimplifier.ready;
mkdirSync(root + 'assets/models', { recursive: true });
const only = process.argv.slice(2);
for (const m of MODELS) {
  if (only.length && !only.includes(m.name)) continue;
  const doc = await io.read(src(m.id));
  if (m.keep) for (const n of doc.getRoot().listNodes()) if (n.getMesh() && !m.keep.test(n.getName())) n.dispose();
  if (m.assemble === 'post') assemblePost(doc);
  await doc.transform(prune(), dedup(), flatten(), join(), weld());
  let tris = 0;
  for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) tris += p.getIndices().getCount() / 3;
  const ratio = Math.min(1, m.tris / tris);
  await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio, error: 0.01 }),
    textureCompress({ encoder: sharp, resize: [512, 512], targetFormat: 'jpeg', quality: 85, slots: /^(?!normalTexture).*$/ }),
    textureCompress({ encoder: sharp, resize: [512, 512], targetFormat: 'jpeg', quality: 90, slots: /normalTexture/ }),
    prune());
  let after = 0;
  for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) after += p.getIndices().getCount() / 3;
  await io.write(`${root}assets/models/${m.name}.glb`, doc);
  console.log(m.name, 'from', m.id, Math.round(tris), '->', Math.round(after), 'tris');
}
