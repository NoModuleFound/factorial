// Objective panel (HUD, top left): current goal, progress for counted goals, and a hint that a click
// folds away. Reads game.objectives; toasts when a goal is completed.
import { $ } from './dom.js';
import { progressOf } from '../sim/objectives.js';

export class ObjectivePanel {
  constructor(game, events, hud, audio) {
    this.game = game; this.hud = hud;
    this.el = $('goal');
    this.el.classList.remove('hidden');
    this.showHint = true;
    this.lastT = 0;
    this.last = '';
    this.onClick = () => { this.showHint = !this.showHint; this.last = ''; this.render(); };
    this.el.addEventListener('click', this.onClick);
    this.unsub = events.on('objective:done', ({ goal, index, total }) => {
      hud.toast(index >= total ? 'All goals complete. The valley has heard you.' : `Goal complete: ${goal.title}`, 3500);
      audio?.click(880);
      this.el.classList.remove('flash'); void this.el.offsetWidth; this.el.classList.add('flash');
      this.render();
    });
    this.render();
  }

  /** Refresh at most every 250 ms of real time (frame dt is clamped, so it would lag at low FPS). */
  update() {
    const now = performance.now();
    if (now - this.lastT < 250) return;
    this.lastT = now;
    this.render();
  }

  render() {
    const o = this.game.objectives, goal = o.current;
    let html;
    if (!goal) {
      html = `<div class="gh">Goals <span>${o.list.length} / ${o.list.length}</span></div><div class="gt">Rescue is on its way. Keep building.</div>`;
    } else {
      const [have, need] = progressOf(goal, this.game);
      const bar = need > 1 ? `<div class="gb"><i style="width:${(100 * have) / need}%"></i><b>${have} / ${need}</b></div>` : '';
      const hint = this.showHint ? `<div class="gi">${goal.hint}</div>` : '';
      html = `<div class="gh">Goal ${o.index + 1} <span>of ${o.list.length}</span><em>${this.showHint ? 'hide' : 'hint'}</em></div>`
        + `<div class="gt">${goal.title}</div>${bar}${hint}`;
    }
    if (html !== this.last) { this.el.innerHTML = html; this.last = html; }
  }

  dispose() {
    this.unsub();
    this.el.removeEventListener('click', this.onClick);
    this.el.classList.add('hidden');
  }
}
