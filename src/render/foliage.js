// Trees (leaf-card broadleaf canopies, stacked-cone pines) and rocks per chunk, as InstancedMesh.
// Every foliage geometry carries a per-instance `aFade` attribute for OcclusionDither Mode A.
import * as THREE from 'three';
import { part, merge, cyl, cone, ico } from './geom.js';
import { hash2 } from '../core/rng.js';

const CANOPY_Y = 3.3;     // canopy centre height for scale 1
const CANOPY_R = 1.9;

export function buildFoliageGeometries(theme) {
  const p = theme.palette;
  const trunk = merge([part(cyl(0.11, 0.2, 2.9, 7), p.trunk, { y: 1.45 })]);
  // Broadleaf: crossed and tilted leaf cards around a centre (alpha-tested texture).
  const cards = [];
  const plane = () => new THREE.PlaneGeometry(2.7, 2.7);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI;
    const ox = Math.cos(a * 2.3) * 0.55, oz = Math.sin(a * 1.7) * 0.55, oy = (i % 3 - 1) * 0.45;
    cards.push(part(plane(), '#ffffff', { x: ox, y: CANOPY_Y + oy, z: oz, ry: a, rx: (i % 2 ? 0.5 : -0.4) }));
  }
  cards.push(part(plane(), '#ffffff', { y: CANOPY_Y + 0.9, rx: -Math.PI / 2, sx: 0.9, sy: 0.9 }));
  const broadleaf = merge(cards);
  const pineParts = (snowy) => {
    const out = [part(cyl(0.09, 0.15, 1.2, 6), p.trunk, { y: 0.6 })];
    const tiers = [[1.5, 2.0, 1.3], [1.2, 1.7, 2.3], [0.85, 1.4, 3.2]];
    for (const [r, h, y] of tiers) {
      out.push(part(cone(r, h, 7), p.pine, { y: y + h / 2 }));
      if (snowy) out.push(part(cone(r * 0.55, h * 0.4, 7), p.snow, { y: y + h * 0.82 }));
    }
    return merge(out);
  };
  const rock = merge([part(ico(0.5, 0), p.rock, { sy: 0.6 })]);
  const ore = ico(0.2, 0); ore.scale(1, 0.55, 1);
  const oreColors = {};
  for (const k in theme.deposits) oreColors[k] = new THREE.Color(theme.deposits[k].color).offsetHSL(0, 0.05, 0.08);
  return { trunk, broadleaf, pine: pineParts(false), pineSnow: pineParts(true), rock, ore, oreColors };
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
  const list = { broadleaf: [], pine: [], pineSnow: [] };
  const rocks = [], ores = [];
  for (let ty = cy * size; ty < cy * size + size; ty++) for (let tx = cx * size; tx < cx * size + size; tx++) {
    const t = world.treeAt(tx, ty);
    if (t) {
      const kind = t.kind === 'broadleaf' ? 'broadleaf' : gen.snowiness(tx, ty) > 0.35 ? 'pineSnow' : 'pine';
      list[kind].push({ tx, ty, t });
    } else if (hash2(tx, ty, gen.seed + 41) < 0.012 && !gen.isWater(tx, ty) && !entityNear(world, tx, ty, 1)) {
      rocks.push({ tx, ty });
    }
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
  const trunks = new THREE.InstancedMesh(instancedGeo(geos.trunk, list.broadleaf.length), mats.trunk, Math.max(1, list.broadleaf.length));
  trunks.count = list.broadleaf.length;
  const meshes = {};
  for (const kind of ['broadleaf', 'pine', 'pineSnow']) {
    const arr = list[kind];
    const mat = kind === 'broadleaf' ? mats.leafAutumn : mats.leafPine;
    const mesh = new THREE.InstancedMesh(instancedGeo(geos[kind], arr.length), mat, Math.max(1, arr.length));
    mesh.count = arr.length;
    mesh.castShadow = true; mesh.receiveShadow = kind !== 'broadleaf';
    meshes[kind] = mesh;
    arr.forEach((e, i) => {
      const x = e.tx + 0.5 + e.t.ox, z = e.ty + 0.5 + e.t.oy, y = heightAt(x, z) - 0.1;
      const sc = e.t.scale;
      q.setFromAxisAngle(up, hash2(e.tx, e.ty, 77) * Math.PI * 2);
      s.set(sc, sc, sc);
      m.compose(v.set(x, y, z), q, s);
      mesh.setMatrixAt(i, m);
      const rec = { x, y, z, top: y + (CANOPY_Y + 1.2) * sc, r: CANOPY_R * sc, canopyY: y + CANOPY_Y * sc,
        kind, mesh, i, tx: e.tx, ty: e.ty, fade: 0, trunkIndex: -1, trunkMesh: null };
      if (kind === 'broadleaf') { trunks.setMatrixAt(i, m); rec.trunkIndex = i; rec.trunkMesh = trunks; }
      trees.push(rec);
      byTile.set(e.tx + ',' + e.ty, rec);
    });
    mesh.computeBoundingSphere();
    group.add(mesh);
  }
  trunks.castShadow = true;
  trunks.computeBoundingSphere();
  group.add(trunks);
  meshes.trunks = trunks;
  if (rocks.length) {
    const rm = new THREE.InstancedMesh(geos.rock, mats.rock, rocks.length);
    rocks.forEach((r, i) => {
      const x = r.tx + 0.5, z = r.ty + 0.5, sc = 0.6 + hash2(r.tx, r.ty, 5) * 1.4;
      q.setFromAxisAngle(up, hash2(r.tx, r.ty, 6) * 6.28);
      m.compose(v.set(x, heightAt(x, z), z), q, s.set(sc, sc, sc));
      rm.setMatrixAt(i, m);
      addProp(r.tx, r.ty, rm, i, 1);
    });
    rm.castShadow = rm.receiveShadow = true;
    rm.computeBoundingSphere();
    group.add(rm);
  }
  if (ores.length) {
    const om = oreStones(ores, geos, mats, heightAt);
    ores.forEach((o, i) => addProp(o.tx, o.ty, om, i, 0));
    group.add(om);
  }
  return { group, trees, byTile, meshes, props };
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
  if (rec.trunkIndex >= 0) { meshes.trunks.setMatrixAt(rec.trunkIndex, zero); meshes.trunks.instanceMatrix.needsUpdate = true; }
  rec.felled = true;
}
