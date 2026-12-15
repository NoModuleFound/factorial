// Keeps the player readable: Mode A (spatial dither hole in foliage/tall objects in front of the player)
// and Mode B (facility cutaway: roof and near walls dissolve while the player is inside).
// API: new OcclusionDither({ camera, player, config, renderer, queryFoliage }) .register() .update(dt) .dispose()
import * as THREE from 'three';
import { patchShader } from './ditherShader.js';

const FOLIAGE_QUERY_R = 14;

export class OcclusionDither {
  /**
   * @param o.camera THREE camera  @param o.player { position: Vector3 } (feet; chest used)  @param o.config CONFIG.dither
   * @param o.renderer THREE.WebGLRenderer (drawing buffer size)  @param o.queryFoliage (x, z, r, out) -> tree records
   */
  constructor({ camera, player, config, renderer, queryFoliage }) {
    this.camera = camera; this.player = player; this.renderer = renderer; this.queryFoliage = queryFoliage;
    this.cfg = { ...config, enabled: true, showVolumes: false };
    this.shared = {
      uDitherOn: { value: 1 }, uPlayerPx: { value: new THREE.Vector2() }, uPlayerDepth: { value: 0 },
      uRadiusPx: { value: new THREE.Vector2() }, uDepthBias: { value: config.depthBias },
    };
    this.patched = new WeakSet();
    this.materialMaxFade = new Map();     // material -> uniform { value } (Mode A cap per type)
    this.facilities = new Set();
    this.foliageUniforms = new Set();
    this.activeTrees = new Set();
    this.query = [];
    this.tmp = new THREE.Vector3(); this.tmp2 = new THREE.Vector3(); this.buf = new THREE.Vector2();
    this.helpers = new THREE.Group();
  }

  /** Patch a material once. instanceFade: read the per-instance aFade attribute. */
  patch(material, { instanceFade = false, maxFade = 1, meshFade = 1 } = {}) {
    if (this.patched.has(material)) return material.userData.dither;
    const local = { uMaxFade: { value: maxFade }, uObjFade: { value: 0 }, uMeshFade: { value: meshFade } };
    material.userData.dither = local;
    const prev = material.onBeforeCompile;
    material.onBeforeCompile = (shader, r) => {
      if (prev) prev.call(material, shader, r);
      Object.assign(shader.uniforms, this.shared, local);
      if (instanceFade) shader.defines = { ...(shader.defines || {}), DITHER_INSTANCE_FADE: '' };
      patchShader(shader);
    };
    const key = 'dither:' + (instanceFade ? 'i' : 'u');
    const prevKey = material.customProgramCacheKey;
    material.customProgramCacheKey = () => (prevKey ? prevKey.call(material) : '') + key;
    material.needsUpdate = true;
    this.patched.add(material);
    return local;
  }

  /**
   * Register an object.
   * foliage: object is an InstancedMesh (or Mesh) whose geometry has aFade; trees come from queryFoliage.
   * facility: parts = [{ mesh, tag: 'roof'|'wallNear'|'always' }], triggerVolume = THREE.Box3.
   * solid: tall non-foliage objects that only need the Mode A hole (meshFade = 1).
   */
  register(object, { type, parts, triggerVolume, maxFade } = {}) {
    if (type === 'foliage') {
      const mats = Array.isArray(object.material) ? object.material : [object.material];
      for (const m of mats) this.foliageUniforms.add(this.patch(m, { instanceFade: !!object.geometry.attributes.aFade, maxFade: maxFade ?? this.cfg.maxFadeFoliage }));
      return null;
    }
    if (type === 'solid') {
      this.patch(object.material, { maxFade: maxFade ?? 0.75, meshFade: 1 });
      return null;
    }
    if (type === 'facility') {
      const rec = { parts: [], volume: triggerVolume, inside: false };
      for (const p of parts) {
        const u = this.patch(p.mesh.material, { maxFade: maxFade ?? 0.85, meshFade: 1 });
        const target = p.tag === 'roof' ? this.cfg.roofTarget : p.tag === 'wallNear' ? this.cfg.wallNearTarget : 0;
        rec.parts.push({ u, target, x: 0, v: 0 });
      }
      this.facilities.add(rec);
      if (this.cfg.showVolumes) this.addHelper(rec);
      return rec;
    }
    throw new Error('unknown occlusion type ' + type);
  }

  unregister(rec) { if (rec) { this.facilities.delete(rec); if (rec.helper) this.helpers.remove(rec.helper); } }

  addHelper(rec) {
    rec.helper = new THREE.Box3Helper(rec.volume, 0xffd37a);
    this.helpers.add(rec.helper);
  }

  setShowVolumes(on) {
    this.cfg.showVolumes = on;
    this.helpers.clear();
    if (on) for (const rec of this.facilities) this.addHelper(rec);
  }

  setFoliageMaxFade(v) { this.cfg.maxFadeFoliage = v; for (const u of this.foliageUniforms) u.uMaxFade.value = v; }

  setEnabled(on) { this.cfg.enabled = on; this.shared.uDitherOn.value = on ? 1 : 0; }

  /** Call after the player and camera have moved. */
  update(dt) {
    const cfg = this.cfg, cam = this.camera;
    this.renderer.getDrawingBufferSize(this.buf);
    const W = this.buf.x, H = this.buf.y;
    const chest = this.tmp.copy(this.player.position); chest.y += 1.0;
    const view = this.tmp2.copy(chest).applyMatrix4(cam.matrixWorldInverse);
    this.shared.uPlayerDepth.value = -view.z;
    chest.project(cam);
    this.shared.uPlayerPx.value.set((chest.x * 0.5 + 0.5) * W, (chest.y * 0.5 + 0.5) * H);
    this.shared.uRadiusPx.value.set(cfg.inner * H, cfg.outer * H);
    this.shared.uDepthBias.value = cfg.depthBias;
    this.updateFoliage(dt);
    this.updateFacilities(dt);
  }

  /** Mode A per-instance strength: smoothstep on the horizontal distance between the canopy centre and
   *  the camera-to-player line of sight at canopy height (equals "under the canopy" when standing below). */
  updateFoliage(dt) {
    const p = this.player.position, cam = this.camera.position, cfg = this.cfg;
    const list = this.queryFoliage(p.x, p.z, FOLIAGE_QUERY_R, this.query);
    for (const t of list) this.activeTrees.add(t);
    const k = 1 - Math.exp(-dt * 8);
    for (const t of this.activeTrees) {
      const py = p.y + 1.0;
      const s = (t.canopyY - py) / Math.max(0.1, cam.y - py);
      const lx = p.x + (cam.x - p.x) * s, lz = p.z + (cam.z - p.z) * s;
      const d = Math.hypot(t.x - lx, t.z - lz);
      const r = t.r + cfg.canopyRadius * 0.35;
      const target = t.felled ? 0 : 1 - smoothstep(r * 0.55, r * 1.25, d);
      t.fade += (target - t.fade) * k;
      if (t.fade < 0.002 && target === 0) { t.fade = 0; this.activeTrees.delete(t); }
      writeFade(t.mesh, t.i, t.fade);
      if (t.trunkIndex >= 0 && t.trunkMesh) writeFade(t.trunkMesh, t.trunkIndex, t.fade);
    }
  }

  /** Mode B: critically damped fade per part (in ~0.3 s, out ~0.5 s). */
  updateFacilities(dt) {
    const p = this.player.position;
    const w = { in: 4.74 / this.cfg.facilityIn, out: 4.74 / this.cfg.facilityOut };
    for (const rec of this.facilities) {
      rec.inside = rec.volume.containsPoint(this.tmp.set(p.x, p.y + 0.5, p.z));
      for (const part of rec.parts) {
        const goal = rec.inside ? part.target : 0;
        const om = goal > part.x ? w.in : w.out;
        // critically damped spring: x'' = -2w x' - w^2 (x - goal)
        const a = -2 * om * part.v - om * om * (part.x - goal);
        part.v += a * dt; part.x += part.v * dt;
        if (Math.abs(part.x - goal) < 1e-3 && Math.abs(part.v) < 1e-3) { part.x = goal; part.v = 0; }
        part.u.uObjFade.value = Math.min(1, Math.max(0, part.x));
      }
    }
  }

  dispose() {
    this.facilities.clear(); this.activeTrees.clear(); this.helpers.clear();
  }
}

function writeFade(mesh, i, v) {
  const a = mesh.geometry.attributes.aFade;
  if (!a || i >= a.count) return;
  if (a.array[i] === v) return;
  a.array[i] = v;
  a.needsUpdate = true;
}

function smoothstep(e0, e1, x) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}
