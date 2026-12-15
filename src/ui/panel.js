// Panel host: one modal panel at a time (inventory/crafting, machine, research). Re-renders at 4 Hz.
import { $ } from './dom.js';

export class PanelHost {
  constructor() {
    this.el = $('panel');
    this.current = null;     // { render(): html, onClick(target), key }
    this.t = 0;
    this.el.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (e.target.closest('.x')) { this.close(); return; }
      if (this.current && this.current.onClick) { this.current.onClick(e.target, e); this.refresh(); }
    });
  }

  get isOpen() { return !!this.current; }

  open(panel) {
    if (this.current && this.current.id === panel.id) { this.close(); return; }
    this.current = panel;
    this.el.classList.remove('hidden');
    this.refresh();
  }

  close() { this.current = null; this.el.classList.add('hidden'); this.el.innerHTML = ''; }

  refresh() {
    if (!this.current) return;
    const html = '<button class="x">&times;</button>' + this.current.render();
    if (html !== this.lastHTML) { this.el.innerHTML = html; this.lastHTML = html; }
  }

  update(dt) {
    if (!this.current) return;
    this.t += dt;
    if (this.t > 0.25) { this.t = 0; if (this.current.alive && !this.current.alive()) this.close(); else this.refresh(); }
  }
}
