// Trees (generated broadleaf and pine variants, see treegen.js), rocks and ore stones per chunk, as InstancedMesh.
// Every foliage geometry carries a per-instance `aFade` attribute for OcclusionDither Mode A.
import * as THREE from 'three';
import { part, merge, ico } from './geom.js';
import { broadleafTree, pineTree } from './treegen.js';
import { hash2 } from '../core/rng.js';

const VARIANTS = 2;        // generated shapes per species; instances also vary by rotation and scale

export function buildFoliageGeometries(theme, low = false, assets = { rocks: [] }) {
  const p = theme.palette;
  const broadleaf = [], pine = [];
  for (let v = 0; v < VARIANTS; v++) { broadleaf.push(broadleafTree(101 + v * 17, low)); pine.push(pineTree(211 + v * 23, low)); }
  const rock = merge([part(ico(0.5, 0), p.rock, { sy: 0.6 })]);
  const ore = ico(0.2, 0); ore.scale(1, 0.55, 1);
  const oreColors = {};
  for (const k in theme.deposits) oreColors[k] = new THREE.Color(theme.deposits[k].color).offsetHSL(0, 0.05, 0.08);
  const props = Object.entries(assets.models || {}).filter(([k]) => k.startsWith('prop_')).map(([, m]) => m);
  return { broadleaf, pine, rock, rocks: assets.rocks, props, ore, oreColors };
}

/** Per-tree crown colour: autumn trees range from red through orange to yellow; conifers vary a little. */
function crownTint(kind, a, b, out) {
  if (kind === 'pineSnow') return out.setRGB(0.95 + a * 0.08, 0.97 + a * 0.06, 1.0);
  if (kind !== 'broadleaf') return out.setRGB(0.85 + a * 0.25, 0.9 + a * 0.2, 0.85 + b * 0.2);
  if (a < 0.3) return out.setRGB(1.0, 0.72 + b * 0.1, 0.66);       // redder
  if (a < 0.75) return out.setRGB(1.0, 0.95 + b * 0.1, 0.92);       // as baked
  return out.setRGB(1.05, 1.15, 0.85 + b * 0.2);                     // more golden
}

/** New geometry sharing vertex data with `base`, plus its own aFade instance attribute. */
function instancedGeo(base, count) {
  const g = new THREE.BufferGeometry();
  for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
  if (base.index) g.setIndex(base.index);
  g.setAttribute('aFade', new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, count)), 1));
  g.boundingSphere = base.boundingSphere;
  return g;
}

/**
 * Build the foliage for one chunk.
 * @returns {{group, trees:Array, byTile:Map}} trees: { x, z, y, top, r, kind, mesh, i, tx, ty }
 */
export function buildChunkFoliage(world, gen, geos, mats, cx, cy, size, heightAt) {
  const groups = new Map();    // "kind:variant" -> tree tiles
  const rocks = [], ores = [], junk = [];
  for (let ty = cy * size; ty < cy * size + size; ty++) for (let tx = cx * size; tx < cx * size + size; tx++) {
    const t = world.treeAt(tx, ty);
    if (t) {
      const kind = t.kind === 'broadleaf' ? 'broadleaf' : gen.snowiness(tx, ty) > 0.35 ? 'pineSnow' : 'pine';
      const key = kind + ':' + Math.floor(hash2(tx, ty, 91) * VARIANTS);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ tx, ty, t });
    } else if (hash2(tx, ty, gen.seed + 41) < 0.012 && !gen.isWater(tx, ty) && !entityNear(world, tx, ty, 1)) {
      rocks.push({ tx, ty });
    }
    // Junk left at the old survey camp around spawn, and a little scattered in the wild.
    // Grouped in clumps (4x4-tile cells) so it reads as dumped junk, not an even sprinkle.
    const near = Math.hypot(tx, ty) < 14 && Math.hypot(tx, ty) > 3.5;
    const clump = hash2(Math.floor(tx / 4) * 7 + 3, Math.floor(ty / 4) * 13 + 5, gen.seed + 911) < (near ? 0.45 : 0.08);
    if (!t && geos.props.length && clump && hash2(tx, ty, gen.seed + 47) < (near ? 0.16 : 0.05)
      && !gen.isWater(tx, ty) && !gen.deposit(tx, ty) && !world.entityAt(tx, ty)) junk.push({ tx, ty });
    const d = !t && gen.deposit(tx, ty);
    if (d && hash2(tx, ty, gen.seed + 43) < 0.5 && !world.entityAt(tx, ty)) ores.push({ tx, ty, res: d.res });
  }
  const group = new THREE.Group();
  const trees = [];
  const props = new Map();     // "x,y" -> [{ mesh, i, margin }]: rocks and ore stones to hide under buildings
  const addProp = (tx, ty, mesh, i, margin) => {
    const k = tx + ',' + ty;
    if (!props.has(k)) props.set(k, []);
    props.get(k).push({ mesh, i, margin });
  };
  const byTile = new Map();
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const meshes = [], tint = new THREE.Color();
  for (const [key, arr] of groups) {
    const [kind, vi] = key.split(':');
    const shape = geos[kind === 'broadleaf' ? 'broadleaf' : 'pine'][+vi];
    const leafMat = kind === 'broadleaf' ? mats.leafAutumn : kind === 'pineSnow' ? mats.leafPineSnow : mats.leafPine;
    const leaf = new THREE.InstancedMesh(instancedGeo(shape.leaves, arr.length), leafMat, arr.length);
    const wood = new THREE.InstancedMesh(instancedGeo(shape.wood, arr.length), kind === 'broadleaf' ? mats.trunk : mats.trunkPine, arr.length);
    leaf.castShadow = wood.castShadow = true;
    leaf.receiveShadow = wood.receiveShadow = true;
    arr.forEach((e, i) => {
      const x = e.tx + 0.5 + e.t.ox, z = e.ty + 0.5 + e.t.oy, y = heightAt(x, z) - 0.1;
      const sc = e.t.scale, sy = sc * (0.9 + hash2(e.tx, e.ty, 78) * 0.2);
      q.setFromAxisAngle(up, hash2(e.tx, e.ty, 77) * Math.PI * 2);
      m.compose(v.set(x, y, z), q, s.set(sc, sy, sc));
      leaf.setMatrixAt(i, m); wood.setMatrixAt(i, m);
      leaf.setColorAt(i, crownTint(kind, hash2(e.tx, e.ty, 79), hash2(e.tx, e.ty, 80), tint));
      const rec = { x, y, z, top: y + shape.height * sy, r: shape.canopyR * sc, canopyY: y + shape.canopyY * sy,
        kind, mesh: leaf, i, tx: e.tx, ty: e.ty, fade: 0, trunkIndex: i, trunkMesh: wood };
      trees.push(rec);
      byTile.set(e.tx + ',' + e.ty, rec);
    });
    for (const mesh of [leaf, wood]) { mesh.computeBoundingSphere(); group.add(mesh); meshes.push(mesh); }
  }
  if (rocks.length) {
    // Scanned rock variants (assets.js) when loaded, else the plain fallback rock; one InstancedMesh each.
    const kinds = geos.rocks.length ? geos.rocks : [{ geometry: geos.rock, material: mats.rock }];
    const byKind = new Map();
    for (const r of rocks) {
      const k = Math.floor(hash2(r.tx, r.ty, 7) * kinds.length);
      if (!byKind.has(k)) byKind.set(k, []);
      byKind.get(k).push(r);
    }
    for (const [k, list] of byKind) {
      const rm = new THREE.InstancedMesh(kinds[k].geometry, kinds[k].material, list.length);
      list.forEach((r, i) => {
        const x = r.tx + 0.5, z = r.ty + 0.5, sc = 0.7 + hash2(r.tx, r.ty, 5) * 1.5;
        q.setFromAxisAngle(up, hash2(r.tx, r.ty, 6) * 6.28);
        m.compose(v.set(x, heightAt(x, z), z), q, s.set(sc, sc * (0.8 + hash2(r.tx, r.ty, 4) * 0.4), sc));
        rm.setMatrixAt(i, m);
        addProp(r.tx, r.ty, rm, i, 1);
      });
      rm.castShadow = rm.receiveShadow = true;
      rm.computeBoundingSphere();
      group.add(rm);
    }
  }
  if (junk.length) for (const mesh of junkMeshes(junk, geos, heightAt, addProp)) group.add(mesh);
  if (ores.length) {
    const om = oreStones(ores, geos, mats, heightAt);
    ores.forEach((o, i) => addProp(o.tx, o.ty, om, i, 0));
    group.add(om);
  }
  return { group, trees, byTile, meshes, props };
}

/** Prop models (assets.js prop_*) at real size, one InstancedMesh per prop part; hidden under buildings. */
function junkMeshes(junk, geos, heightAt, addProp) {
  const byProp = new Map();
  for (const j of junk) {
    const k = Math.floor(hash2(j.ty * 31 + 17, j.tx * 57 + 3, 977) * geos.props.length);   // uncorrelated with placement
    if (!byProp.has(k)) byProp.set(k, []);
    byProp.get(k).push(j);
  }
  const out = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
  for (const [k, list] of byProp) for (const part of geos.props[k].parts) {
    const mesh = new THREE.InstancedMesh(part.geometry, part.material, list.length);
    list.forEach((j, i) => {
      const x = j.tx + 0.25 + hash2(j.tx, j.ty, 49) * 0.5, z = j.ty + 0.25 + hash2(j.tx, j.ty, 50) * 0.5;
      const lying = hash2(j.tx, j.ty, 51) < 0.25;          // some barrels and cans tipped over
      e.set(lying ? Math.PI / 2 : 0, hash2(j.tx, j.ty, 52) * 6.28, 0, 'YXZ');
      mesh.setMatrixAt(i, m.compose(v.set(x, heightAt(x, z) + (lying ? 0.25 : 0), z), q.setFromEuler(e), one));
      addProp(j.tx, j.ty, mesh, i, 0);
    });
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    out.push(mesh);
  }
  return out;
}

/** Low ore stones scattered over deposit tiles, tinted by resource, so patches read at a glance. */
function oreStones(ores, geos, mats, heightAt) {
  const mesh = new THREE.InstancedMesh(geos.ore, mats.ore, ores.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0), white = new THREE.Color(1, 1, 1);
  ores.forEach((o, i) => {
    const x = o.tx + 0.2 + hash2(o.tx, o.ty, 8) * 0.6, z = o.ty + 0.2 + hash2(o.tx, o.ty, 9) * 0.6;
    const sc = 0.7 + hash2(o.tx, o.ty, 10) * 0.8;
    q.setFromAxisAngle(up, hash2(o.tx, o.ty, 11) * 6.28);
    mesh.setMatrixAt(i, m.compose(v.set(x, heightAt(x, z) - 0.02, z), q, s.set(sc, sc, sc)));
    mesh.setColorAt(i, geos.oreColors[o.res] || white);
  });
  mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  return mesh;
}

function entityNear(world, tx, ty, r) {
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (world.entityAt(tx + dx, ty + dy)) return true;
  return false;
}

/** Hide rocks / ore stones on a tile (a building was placed over or, for rocks, next to it). */
export function hideProps(props, tx, ty, margin) {
  const list = props.get(tx + ',' + ty);
  if (!list) return;
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  for (const p of list) if (p.margin >= margin) { p.mesh.setMatrixAt(p.i, zero); p.mesh.instanceMatrix.needsUpdate = true; }
}

/** Hide a felled tree's instances (scale to zero). */
export function hideTree(rec, meshes) {
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  rec.mesh.setMatrixAt(rec.i, zero);
  rec.mesh.instanceMatrix.needsUpdate = true;
  if (rec.trunkMesh) { rec.trunkMesh.setMatrixAt(rec.trunkIndex, zero); rec.trunkMesh.instanceMatrix.needsUpdate = true; }
  rec.felled = true;
}
