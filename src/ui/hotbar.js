// Hotbar: 9 item shortcuts (counts from the inventory). Click selects; number keys handled by Interaction.
import { $, slotHTML } from './dom.js';

export class Hotbar {
  constructor(interaction) {
    this.ix = interaction;
    this.el = $('hotbar');
    this.key = '';
    this.el.addEventListener('pointerdown', (e) => {
      const s = e.target.closest('[data-i]');
      if (!s) return;
      const i = +s.dataset.i;
      this.ix.slot = this.ix.slot === i ? -1 : i;
      e.stopPropagation();
    });
  }

  update(game) {
    const p = game.player;
    const parts = p.hotbar.map((it) => (it ? it + ':' + p.inv.count(it) : '-'));
    const key = parts.join('|') + '#' + this.ix.slot;
    if (key === this.key) return;
    this.key = key;
    this.el.innerHTML = p.hotbar.map((it, i) =>
      slotHTML(game.data.items, it, it ? p.inv.count(it) : null, `data-i="${i}"`)
        .replace('class="slot"', `class="slot${i === this.ix.slot ? ' sel' : ''}"`)
        .replace('</div>', `<span class="k">${i + 1}</span></div>`)).join('');
  }
}
