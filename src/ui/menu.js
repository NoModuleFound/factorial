// Main / pause / win menus with controls help and settings (persisted via Settings).
import { $ } from './dom.js';

const KEYS = '<ul><li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move &nbsp; <kbd>Shift</kbd> run &nbsp; wheel: zoom &nbsp; middle-drag: pan, <kbd>Space</kbd> recentre</li>' +
  '<li><kbd>1</kbd>-<kbd>9</kbd> hotbar &nbsp; <kbd>LMB</kbd> place / mine / fell / open &nbsp; <kbd>RMB</kbd> remove &nbsp; <kbd>R</kbd> rotate &nbsp; <kbd>Q</kbd> empty hand</li>' +
  '<li><kbd>E</kbd> open machine &nbsp; <kbd>Tab</kbd>/<kbd>I</kbd> inventory and crafting &nbsp; <kbd>T</kbd> research &nbsp; <kbd>N</kbd> minimap zoom</li>' +
  '<li><kbd>Esc</kbd> pause &nbsp; <kbd>M</kbd> mute &nbsp; <kbd>O</kbd> occlusion dither on/off &nbsp; <kbd>P</kbd> show trigger volumes &nbsp; <kbd>`</kbd> dither panel</li>' +
  '<li>Gamepad: left stick move, A use, Y rotate</li></ul>';
const TOUCH = '<ul><li>Left stick: move (push to the edge to run); pinch or the minimap for zoom</li><li>Tap the ground to aim, <b>USE</b> place / mine, <b>DEL</b> remove, <b>ROT</b> rotate, <b>E</b> open</li><li><b>INV</b> inventory and crafting, <b>RES</b> research</li></ul>';
const GOAL = '<ul><li>Drill ore on deposits, run it on Runners into Kilns with Arms, and store bars in Crates.</li><li>Power: a Peat Engine (feed it peat) or Windmills, linked by Cable Posts. Low power slows every machine.</li><li>Frost: below 0 C machines slow down. Braziers and working Kilns keep them warm.</li><li>Research in a Field Station with Field Journals. Build the Signal Beacon and charge it to be rescued.</li></ul>';

export class Menu {
  constructor({ settings, onAction }) {
    this.el = $('menu'); this.settings = settings; this.onAction = onAction;
    this.el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]');
      if (b) this.onAction(b.dataset.a);
    });
    this.el.addEventListener('input', (e) => {
      const t = e.target;
      if (t.id === 's-vol') settings.set('volume', +t.value);
      if (t.id === 's-pan') settings.set('panSens', +t.value);
      if (t.id === 's-q') settings.set('quality', t.value);
      this.onAction('settings');
    });
  }

  get visible() { return !this.el.classList.contains('hidden'); }
  hide() { this.el.classList.add('hidden'); }

  /** mode: 'menu' | 'pause' | 'win' */
  show(mode, hasSave) {
    const s = this.settings;
    const title = mode === 'win' ? 'RESCUED' : mode === 'pause' ? 'PAUSED' : 'COLD RIDGE';
    const sub = mode === 'win' ? 'The beacon reached the valley. A rotor beat answers over the ridge.' : 'Build a works on the ridge. Call for rescue before deep winter.';
    let row = '';
    if (mode === 'pause') row = '<button class="pri" data-a="resume">Resume</button><button data-a="save">Save</button><button data-a="new">New game</button>';
    else if (mode === 'win') row = '<button class="pri" data-a="resume">Keep building</button><button data-a="new">New game</button>';
    else row = (hasSave ? '<button class="pri" data-a="continue">Continue</button><button data-a="new">New game</button>' : '<button class="pri" data-a="new">Start new game</button>');
    this.el.innerHTML = `<div class="wrap"><h1>${title}</h1><div class="sub">${sub}</div><div class="row">${row}<button data-a="fs">Fullscreen</button></div>` +
      `<div class="grid"><div class="card"><h3>Goal</h3>${GOAL}</div><div class="card"><h3>Keyboard and mouse</h3>${KEYS}</div><div class="card"><h3>Touch</h3>${TOUCH}</div>` +
      `<div class="card"><h3>Settings</h3><label>Volume <input id="s-vol" type="range" min="0" max="1" step="0.05" value="${s.get('volume')}"></label>` +
      `<label>Pan speed <input id="s-pan" type="range" min="0.3" max="2.5" step="0.1" value="${s.get('panSens')}"></label>` +
      `<label>Quality <select id="s-q">${['auto', 'low', 'high'].map((q) => `<option ${q === s.get('quality') ? 'selected' : ''}>${q}</option>`).join('')}</select></label>` +
      '<div style="opacity:.6;font-size:12px">Quality changes apply after reload.</div></div></div></div>';
    this.el.classList.remove('hidden');
  }
}
