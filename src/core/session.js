// One running game: wires sim, view, player control and UI for a frame/tick. Created by main.js.
import { WorldView } from '../render/view.js';
import { PlayerController } from '../player/controller.js';
import { Interaction } from '../player/interaction.js';
import { Hotbar } from '../ui/hotbar.js';
import { inventoryPanel } from '../ui/inventoryPanel.js';
import { machinePanel } from '../ui/machinePanel.js';
import { researchPanel } from '../ui/researchPanel.js';
import { Minimap } from '../ui/minimap.js';
import { DebugPanel } from '../ui/debugPanel.js';
import { ObjectivePanel } from '../ui/objectives.js';

export class Session {
  constructor({ game, renderer, input, events, config, settings, audio, hud, panels, saves, assets }) {
    Object.assign(this, { game, input, events, config, settings, audio, hud, panels, saves });
    this.view = new WorldView({ renderer, game, events, config, assets });
    this.controller = new PlayerController(game.player, game.world, config.player);
    this.ix = new Interaction({ game, view: this.view, input, events });
    this.hotbar = new Hotbar(this.ix);
    this.minimap = new Minimap(game);
    this.debug = new DebugPanel(this.view.dither);
    this.goals = new ObjectivePanel(game, events, hud, audio);
    this.autosave = 0;
    this.fps = { t: 0, n: 0, v: 0 };
    this.unsubs = [
      events.on('ui:openMachine', (e) => panels.open(machinePanel(game, e))),
      events.on('research:done', (k) => hud.toast(`Research complete: ${game.data.tech[k].name}`)),
      events.on('craft:done', () => audio.click(700)),
      events.on('sfx', (k) => audio.click(k === 'place' ? 520 : 300)),
      events.on('deposit:empty', () => hud.toast('A deposit tile ran dry')),
      events.on('beacon:done', () => events.emit('game:won')),
    ];
  }

  tick(dt) { this.game.tick(dt); }

  frame(dt) {
    const inp = this.input, v = this.view;
    if (inp.take('inventory')) this.panels.open(inventoryPanel(this.game, this.ix));
    if (inp.take('research')) this.panels.open(researchPanel(this.game));
    if (inp.take('ditherToggle')) { v.dither.setEnabled(!v.dither.cfg.enabled); this.hud.toast('Occlusion dither ' + (v.dither.cfg.enabled ? 'on' : 'off')); }
    if (inp.take('ditherVolumes')) v.dither.setShowVolumes(!v.dither.cfg.showVolumes);
    if (inp.take('debugPanel')) this.debug.toggle();
    if (inp.take('minimapZoom')) this.minimap.zoom();
    if (inp.take('recenter')) v.rig.recenter();
    if (inp.take('mute')) this.hud.toast(this.audio.toggleMute() ? 'Sound off' : 'Sound on');
    const w = inp.takeWheel();
    if (w) v.rig.zoom(w);
    const pan = inp.takePan();
    if (pan.x || pan.y) v.rig.panBy(pan.x, pan.y, this.settings.get('panSens'));
    this.controller.update(dt, inp);
    this.ix.frame(dt);
    v.frame(dt);
    this.hud.setPrompt(this.ix.prompt);
    const now = performance.now();           // real time: loop dt is clamped and would over-report
    this.fps.n++;
    if (!this.fps.t) this.fps.t = now;
    if (now - this.fps.t >= 1000) { this.fps.v = (this.fps.n * 1000) / (now - this.fps.t); this.fps.t = now; this.fps.n = 0; }
    const g = this.game;
    this.hud.update(dt, g, `${Math.round(this.fps.v)} fps  machines ${g.world.machines.length + g.world.arms.length}  items ${v.items.count}`);
    this.hotbar.update(g);
    this.panels.update(dt);
    this.minimap.update(dt);
    this.goals.update();
    this.audio.update(g.climate.wind);
    this.debug.update(`trees active ${v.dither.activeTrees.size}, facilities ${v.dither.facilities.size}`);
    this.autosave += dt;
    if (this.autosave >= this.config.autosaveSeconds) { this.autosave = 0; this.saves.save(g, true); }
  }

  dispose() {
    this.unsubs.forEach((u) => u());
    this.goals.dispose();
    this.panels.close();
    this.view.dispose();
  }
}
