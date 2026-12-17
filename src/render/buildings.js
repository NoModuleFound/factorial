// Renders sim entities with instanced meshes; animates arms, drills, rotors, flames and status lamps.
// Read-only view of the simulation: listens to entity:add/remove, reads entity state each frame.
import * as THREE from 'three';
import { std } from './materials.js';
import { buildModels, KIND_PARTS, LAMP_Y } from './models.js';
import { InstancePool } from './instances.js';
import { fitModel } from './modelFit.js';
import { runnerTexture } from './textures.js';

// Scanned parts added to a primitive model, in building-local space (height = target height in metres).
const EXTRAS = {
  beacon: [{ asset: 'part_cabinet', at: [1.0, 0.3, 0.8], height: 1.5, ry: -Math.PI / 2 },
    { asset: 'part_searchlight', at: [0.05, 8.16, 0], height: 0.6, ry: 0 }],
};
const ANIM = { arm: 'armArm', drill: 'drillBit', windmill: 'windRotor', flywheel: 'flyWheel', brazier: 'flame' };
const LAMP_COLORS = { ok: new THREE.Color('#58e06a'), low: new THREE.Color('#f2c14e'), off: new THREE.Color('#e04a3a'), idle: new THREE.Color('#7d8790') };

export class BuildingView {
  constructor({ scene, mats, events, heightAt, facilities, assets = { models: {} } }) {
    this.scene = scene; this.heightAt = heightAt; this.facilities = facilities;
    this.models = buildModels();
    this.assetModels = assets.models || {};
    this.fitted = new Map();      // kind -> { keys, height, parts } for kinds drawn with a loaded model
    this.partMats = {};
    this.pools = new Map();
    this.runnerMats = {
      runner: std({ map: runnerTexture('#e0a640'), roughness: 0.7 }),
      fast_runner: std({ map: runnerTexture('#e2553f'), roughness: 0.7 }),
    };
    this.lampMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.vertexMat = mats.vertexFlat;
    this.vs = new Map();
    this.belts = new Map(); this.beltCheck = 0;
    this.animated = new Map();    // id -> entity (entities with an animated part or lamp)
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(1, 1, 1);
    this.up = new THREE.Vector3(0, 1, 0); this.qa = new THREE.Quaternion();
    this.time = 0;
    const touch = (fn) => (e) => { fn(e); this.beltCheck = 30; };
    this.unsubs = [events.on('entity:add', touch((e) => this.add(e))), events.on('entity:remove', touch((e) => this.remove(e)))];
  }

  /** View-only state per entity (base height, spin angles); the sim objects are never written. */
  state(e) {
    let st = this.vs.get(e.id);
    if (!st) { st = { y: this.heightAt(e.x + e.w / 2, e.y + e.h / 2), spin: 0 }; this.vs.set(e.id, st); }
    return st;
  }

  yOf(e) { return this.state(e).y; }

  pool(name, material = this.vertexMat, opts = {}, model = name) {
    if (!this.pools.has(name)) this.pools.set(name, new InstancePool(this.scene, this.models[model], material, opts));
    return this.pools.get(name);
  }

  /** World transform for an entity's footprint centre and facing. */
  base(e, out) {
    const cx = e.x + e.w / 2, cz = e.y + e.h / 2;
    this.q.setFromAxisAngle(this.up, -e.dir * Math.PI / 2);
    return out.compose(this.v.set(cx, this.state(e).y, cz), this.q, this.s);
  }

  /** Loaded model for a kind fitted to its footprint (registered as pool geometries), or null. */
  fittedModel(kind, def) {
    if (this.fitted.has(kind)) return this.fitted.get(kind);
    const model = this.assetModels[kind];
    let f = null;
    if (model && model.parts.length) {
      const { parts, height } = fitModel(model, kind, def);
      const keys = parts.map((p, i) => {
        const key = `model:${kind}:${i}`;
        this.models[key] = p.geometry;
        this.partMats[key] = p.material;
        return key;
      });
      f = { keys, height, parts };
    }
    this.fitted.set(kind, f);
    return f;
  }

  /** Pool keys of the scanned extras for a kind (built once). */
  extrasFor(kind) {
    if (this.extraKeys?.has(kind)) return this.extraKeys.get(kind);
    this.extraKeys ??= new Map();
    const keys = [];
    (EXTRAS[kind] || []).forEach((x, i) => {
      const model = this.assetModels[x.asset];
      if (!model) return;
      const box = new THREE.Box3();
      for (const p of model.parts) box.union(p.geometry.boundingBox);
      const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3()), k = x.height / size.y;
      const mat = new THREE.Matrix4().makeTranslation(...x.at)
        .multiply(new THREE.Matrix4().makeRotationY(x.ry))
        .multiply(new THREE.Matrix4().makeScale(k, k, k))
        .multiply(new THREE.Matrix4().makeTranslation(-c.x, -box.min.y, -c.z));
      model.parts.forEach((p, j) => {
        const key = `extra:${kind}:${i}:${j}`;
        this.models[key] = p.geometry.clone().applyMatrix4(mat);
        this.partMats[key] = p.material;
        keys.push(key);
      });
    });
    this.extraKeys.set(kind, keys);
    return keys;
  }

  /** Lamp height above the base: just over a loaded model, else the primitive model's value. */
  lampY(e) { const f = this.fitted.get(e.kind); return f ? f.height + 0.3 : LAMP_Y[e.kind]; }

  add(e) {
    if (e.def.facility) { this.facilities.add(e); this.animated.set(e.id, e); return; }
    const m = this.base(e, this.m);
    const f = e.type === 'belt' ? null : this.fittedModel(e.kind, e.def);
    if (e.type === 'belt') { this.addBelt(e, m); this.belts.set(e.id, e); }
    else if (f) for (const k of f.keys) this.pool(k, this.partMats[k]).add(e.id, m);
    else for (const p of KIND_PARTS[e.kind] || []) this.pool(p).add(e.id, m);
    if (!f) for (const k of this.extrasFor(e.kind)) this.pool(k, this.partMats[k]).add(e.id, m);
    const anim = ANIM[e.kind] && !(f && e.kind === 'drill') ? ANIM[e.kind] : null;   // the drill press has no loose bit
    if (anim) this.pool(anim).add(e.id, m);
    if (LAMP_Y[e.kind] !== undefined) this.pool('lamp', this.lampMat, { shadows: false, colors: true }).add(e.id, m);
    if (anim || LAMP_Y[e.kind] !== undefined) this.animated.set(e.id, e);
  }

  /** Straight or curved runner, chosen from the sim's input direction. */
  addBelt(e, m) {
    const turn = (e.dir - e.inDir + 4) % 4;
    const c = turn === 1 || turn === 3 ? 'Curve' : '';
    const top = c ? 'runnerCurveTop' + turn : 'runnerTop', frame = c ? 'runnerCurveFrame' + turn : 'runnerFrame';
    this.pool(frame).add(e.id, m);
    this.pool(top + ':' + e.kind, this.runnerMats[e.kind], { shadows: false }, top).add(e.id, m);
    this.state(e).inDir = e.inDir;
  }

  /** Belt shapes change when neighbours are added or removed: recheck for a short while after. */
  refreshBelts() {
    if (this.beltCheck <= 0) return;
    this.beltCheck--;
    for (const e of this.belts.values()) {
      if (this.state(e).inDir === e.inDir) continue;
      for (const p of this.pools.values()) p.remove(e.id);
      this.addBelt(e, this.base(e, this.m));
    }
  }

  remove(e) {
    this.belts.delete(e.id);
    if (e.def.facility) { this.facilities.remove(e); this.animated.delete(e.id); return; }
    for (const p of this.pools.values()) p.remove(e.id);
    this.animated.delete(e.id);
    this.vs.delete(e.id);
  }


  update(dt) {
    this.time += dt;
    for (const kind in this.runnerMats) {
      const t = this.runnerMats[kind].map;
      t.offset.x -= dt * (kind === 'fast_runner' ? 4 : 2) / 1;   // texture u runs along travel
      t.offset.x %= 1;
    }
    this.refreshBelts();
    const m = this.m, q = this.q, v = this.v, s = this.s;
    for (const e of this.animated.values()) {
      const rot = -e.dir * Math.PI / 2;
      const cx = e.x + e.w / 2, cz = e.y + e.h / 2, st = this.state(e), by = st.y;
      const eff = (e.powerFactor ?? 1) * (e.frost ?? 1);
      switch (e.kind) {
        case 'arm': {
          const ang = Math.PI * (1 - 2 * Math.min(0.5, e.phase));
          q.setFromAxisAngle(this.up, rot + ang);
          m.compose(v.set(cx, by, cz), q, s);
          this.pools.get('armArm').set(e.id, m);
          break;
        }
        case 'drill': {
          if (this.fitted.get('drill')) break;              // a loaded drill model has no loose bit
          st.spin += e.working ? dt * 6 * eff : 0;
          q.setFromAxisAngle(this.up, st.spin);
          m.compose(v.set(cx, by + (e.working ? Math.sin(st.spin * 0.7) * 0.15 - 0.2 : 0), cz), q, s);
          this.pools.get('drillBit').set(e.id, m);
          break;
        }
        case 'windmill': {
          st.spin += dt * (e.output / e.def.output) * 4;
          q.setFromAxisAngle(this.up, rot);
          this.qa.setFromAxisAngle(v.set(1, 0, 0), st.spin);
          q.multiply(this.qa);
          m.compose(v.set(cx, by + 5.6, cz).addScaledVector(dirVec(e.dir, this.v2 || (this.v2 = new THREE.Vector3())), 0.55), q, s);
          this.pools.get('windRotor').set(e.id, m);
          break;
        }
        case 'flywheel': {
          st.spin += dt * (e.stored / e.def.capacity) * 8;
          q.setFromAxisAngle(this.up, rot);
          this.qa.setFromAxisAngle(v.set(0, 0, 1), st.spin);
          q.multiply(this.qa);
          m.compose(v.set(cx, by + 0.95, cz), q, s);
          this.pools.get('flyWheel').set(e.id, m);
          break;
        }
        case 'brazier': {
          const f = e.working ? 0.85 + 0.25 * Math.sin(this.time * 17 + e.id) : 0.001;
          q.identity();
          const rim = this.fitted.get('brazier') ? this.fitted.get('brazier').height - 0.65 : 0;   // flame at the stove's rim
          m.compose(v.set(cx, by + rim, cz), q, this.s.set(f, f * (0.9 + 0.2 * Math.sin(this.time * 11)), f));
          this.s.set(1, 1, 1);
          this.pools.get('flame').set(e.id, m);
          break;
        }
        default: break;
      }
      if (LAMP_Y[e.kind] !== undefined) this.lamp(e);
      if (e.def.facility) this.facilities.updateLamp(e, lampColor(e));
    }
    for (const p of this.pools.values()) p.commit();
  }

  lamp(e) {
    const pool = this.pools.get('lamp');
    if (!pool) return;
    q.identity();
    this.m.compose(this.v.set(e.x + e.w / 2, this.state(e).y + this.lampY(e), e.y + e.h / 2), q, this.s);
    pool.set(e.id, this.m);
    pool.setColor(e.id, lampColor(e));
  }

  dispose() {
    this.unsubs.forEach((u) => u());
    for (const p of this.pools.values()) p.dispose();
    for (const k in this.runnerMats) { this.runnerMats[k].map.dispose(); this.runnerMats[k].dispose(); }
  }
}

const q = new THREE.Quaternion();

export function lampColor(e) {
  const gen = e.type === 'burner_gen' || e.type === 'wind_gen' || e.type === 'storage_power';
  if (gen) return e.net ? LAMP_COLORS.ok : LAMP_COLORS.off;
  if (!e.net) return LAMP_COLORS.off;
  if (!e.wants) return LAMP_COLORS.idle;
  if ((e.powerFactor ?? 1) < 0.999) return e.powerFactor > 0 ? LAMP_COLORS.low : LAMP_COLORS.off;
  return LAMP_COLORS.ok;
}

function dirVec(dir, out) {
  return out.set([1, 0, -1, 0][dir], 0, [0, 1, 0, -1][dir]);
}
