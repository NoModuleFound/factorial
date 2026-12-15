// Tooltip for any element with data-tip (hotbar, inventory, panels).
import { $ } from './dom.js';

export class Tooltip {
  constructor() {
    this.el = $('tooltip');
    addEventListener('pointermove', (e) => {
      const t = e.target && e.target.closest && e.target.closest('[data-tip]');
      if (!t) { this.el.classList.add('hidden'); return; }
      this.el.textContent = t.dataset.tip;
      this.el.style.left = e.clientX + 14 + 'px';
      this.el.style.top = e.clientY + 14 + 'px';
      this.el.classList.remove('hidden');
    });
  }
}
