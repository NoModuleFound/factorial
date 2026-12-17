// Bootstrap and wiring only: load data, build shared services, switch between menu and a Session.
import { CONFIG } from './core/config.js';
import { EventBus } from './core/events.js';
import { Loop } from './core/loop.js';
import { Input } from './core/input.js';
import { Settings } from './core/storage.js';
import { SaveManager } from './core/save.js';
import { loadData } from './core/data.js';
import { Audio } from './core/audio.js';
import { Session } from './core/session.js';
import { Game } from './sim/game.js';
import { Renderer } from './render/renderer.js';
import { loadRenderAssets } from './render/assets.js';
import { Hud } from './ui/hud.js';
import { Menu } from './ui/menu.js';
import { PanelHost } from './ui/panel.js';
import { Tooltip } from './ui/tooltip.js';
import { TouchControls } from './ui/touch.js';
import { $ } from './ui/dom.js';

async function boot() {
  const [data, assets] = await Promise.all([loadData(), loadRenderAssets().catch(() => ({ rocks: [], models: {} }))]);
  const events = new EventBus();
  const settings = new Settings(CONFIG.settingsKey);
  const canvas = $('c');
  const renderer = new Renderer(canvas, settings.get('quality'));
  const input = new Input(canvas);
  const audio = new Audio(settings.get('volume'));
  const saves = new SaveManager(CONFIG.saveKey, data, events);
  const hud = new Hud(events);
  const panels = new PanelHost();
  new Tooltip();
  new TouchControls(input, canvas);
  const urlSeed = new URLSearchParams(location.search).has('seed') ? +new URLSearchParams(location.search).get('seed') : null;
  let session = null;
  let mode = 'menu';

  const begin = (game) => {
    if (session) session.dispose();
    session = new Session({ game, renderer, input, events, config: CONFIG, settings, audio, hud, panels, saves, assets });
    mode = 'playing'; menu.hide(); hud.show(true); audio.start();
    window.__crw = { game, session };       // debugging/test hook (read-only use)
  };
  const menu = new Menu({
    settings,
    onAction(a) {
      if (a === 'new') { const g = new Game({ data, seed: urlSeed ?? ((Math.random() * 1e9) | 0), events }); g.newGame(); begin(g); saves.save(g, true); }
      else if (a === 'continue') { const g = saves.load(); if (g) begin(g); }
      else if (a === 'resume') { mode = 'playing'; menu.hide(); }
      else if (a === 'save' && session) saves.save(session.game);
      else if (a === 'fs') document.documentElement.requestFullscreen?.();
      else if (a === 'settings') audio.setVolume(settings.get('volume'));
    },
  });
  events.on('game:won', () => { mode = 'menu'; if (session) saves.save(session.game, true); menu.show('win', true); });
  addEventListener('beforeunload', () => { if (session && mode !== 'menu') saves.save(session.game, true); });

  const loop = new Loop({
    hz: CONFIG.tickHz,
    tick: (dt) => { if (session && mode === 'playing') session.tick(dt); },
    frame: (dt) => {
      if (input.take('menu')) {
        if (panels.isOpen) panels.close();
        else if (session && mode === 'playing') { mode = 'paused'; menu.show('pause', true); }
        else if (session && mode === 'paused') { mode = 'playing'; menu.hide(); }
      }
      if (session) {
        if (mode === 'playing') session.frame(dt);
        else session.view.frame(0);
      }
      input.endFrame();
    },
  });
  $('loading').classList.add('hidden');
  menu.show('menu', saves.hasSave());
  loop.start();
}

boot().catch((e) => {
  console.error(e);
  $('loadmsg').textContent = 'Failed to start: ' + (e && e.message ? e.message : e);
});
