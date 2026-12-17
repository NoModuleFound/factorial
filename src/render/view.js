// WorldView: composes every render module for one game session. Reads sim state, never writes it.
import * as THREE from 'three';
import { Materials, std } from './materials.js';
import { CameraRig } from './camera.js';
import { Sky } from './sky.js';
import { Environment } from './environment.js';
import { ChunkView } from './chunks.js';
import { BuildingView } from './buildings.js';
import { FacilityView } from './facility.js';
import { BeltItemView } from './beltItems.js';
import { Ghost } from './ghost.js';
import { WireView } from './wires.js';
import { Snowfall } from './snow.js';
import { buildWater, surfaceHeight } from './terrain.js';
import { OcclusionDither } from './OcclusionDither.js';
import { PlayerModel } from '../player/model.js';

export class WorldView {
  constructor({ renderer, game, events, config, assets = { rocks: [], models: {} } }) {
    this.renderer = renderer; this.game = game; this.config = config;
    const scene = (this.scene = renderer.scene);
    this.root = new THREE.Group();
    scene.add(this.root);
    const theme = game.data.theme;
    this.mats = new Materials(theme);
    this.heightAt = (x, z) => surfaceHeight(game.gen, x, z);
    this.rig = new CameraRig(config.camera);
    renderer.onSize((w, h) => this.rig.setAspect(w, h));
    this.sky = new Sky(this.root, theme, renderer.low, scene);
    this.env = new Environment(renderer.gl, scene);
    this.root.add(buildWater(this.mats.water));
    this.chunks = new ChunkView({ scene: this.root, world: game.world, gen: game.gen, theme, mats: this.mats, size: config.chunk, radius: renderer.low ? 2 : 3, low: renderer.low, assets, events });
    this.facilities = new FacilityView({ scene: this.root, mats: this.mats, heightAt: this.heightAt });
    this.buildings = new BuildingView({ scene: this.root, mats: this.mats, events, heightAt: this.heightAt, facilities: this.facilities, assets });
    this.items = new BeltItemView(this.root, game.data.items);
    this.ghost = new Ghost(this.root, this.mats, this.buildings.models, (kind, def) => this.buildings.fittedModel(kind, def));
    this.wires = new WireView(this.root, (e) => this.buildings.yOf(e));
    this.snow = new Snowfall(this.root);
    this.playerMat = std({ vertexColors: true, flatShading: true, roughness: 0.8 });
    this.player = new PlayerModel(this.root, this.playerMat);
    this.playerPos = new THREE.Vector3();
    this.treeBuf = [];
    this.dither = new OcclusionDither({
      camera: this.rig.camera, player: { position: this.playerPos }, config: config.dither, renderer: renderer.gl,
      queryFoliage: (x, z, r, out) => this.chunks.treesNear(x, z, r, out),
    });
    for (const m of [this.mats.leafAutumn, this.mats.leafPine, this.mats.leafPineSnow, this.mats.trunk, this.mats.trunkPine]) this.dither.register({ material: m, geometry: { attributes: { aFade: true } } }, { type: 'foliage' });
    this.dither.register({ material: this.mats.vertexFlat }, { type: 'solid', maxFade: 0.7 });
    for (const model of Object.values(assets.models || {})) for (const p of model.parts) this.dither.register({ material: p.material }, { type: 'solid', maxFade: 0.7 });
    this.facilities.onAdd.push((rec) => { rec.dither = this.dither.register(rec.group, { type: 'facility', parts: rec.parts, triggerVolume: rec.volume }); });
    this.facilities.onRemove.push((rec) => this.dither.unregister(rec.dither));
    this.root.add(this.dither.helpers);
    this.wiresDirty = true;
    game.world.onTopology.push(() => { this.wiresDirty = true; });
    for (const e of game.world.entities.values()) this.buildings.add(e);
    this.syncPlayer(0);
    this.rig.snap(this.playerPos);
  }

  syncPlayer(dt) {
    const p = this.game.player;
    this.playerPos.set(p.x, this.heightAt(p.x, p.y), p.y);
    this.player.update(dt, this.playerPos.x, this.playerPos.y, this.playerPos.z, p.facing, p.speed, !!p.mining);
  }

  /** Per-frame render update (after the sim ticks). */
  frame(dt) {
    const g = this.game;
    this.syncPlayer(dt);
    this.rig.update(dt, this.playerPos);
    const focus = this.rig.focus;
    this.chunks.update(focus);
    if (this.wiresDirty && !g.power.dirty) { this.wires.rebuild(g.power.networks); this.wiresDirty = false; }
    this.buildings.update(dt);
    this.items.update(g.belts.order, g.world.arms, focus, (e) => this.buildings.yOf(e));
    const snowy = g.gen.snowiness(this.playerPos.x, this.playerPos.z);
    this.sky.update(g.climate, focus, snowy);
    this.snow.update(dt, focus, Math.max(g.climate.snowfall, snowy * 0.6), g.climate.wind);
    this.dither.update(dt);
    this.renderer.render(this.rig.camera);
  }

  /** Ground point under a screen pixel. */
  pick(px, py) {
    const { w, h } = this.renderer.size;
    return this.rig.pickGround(px, py, w, h, this.heightAt);
  }

  dispose() {
    this.chunks.disposeAll();
    this.buildings.dispose();
    this.items.dispose();
    this.dither.dispose();
    this.renderer.scene.remove(this.root);
    this.env.dispose();
    this.mats.dispose();
  }
}
