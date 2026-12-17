// Inventory + hand-crafting panel. Click an item to put it on the selected hotbar slot.
import { slotHTML, esc, ingredientsText } from './dom.js';

export function inventoryPanel(game, interaction) {
  const D = game.data;
  return {
    id: 'inventory',
    render() {
      const p = game.player;
      const inv = p.inv.slots.map((s, i) => slotHTML(D.items, s && s.item, s && s.count, `data-inv="${i}"`)).join('');
      const rec = Object.keys(D.recipes).filter((k) => !D.recipes[k].in_machine && game.world.isUnlocked(k)).map((k) => {
        const r = D.recipes[k], ok = p.canCraft(game.world, k);
        const out = Object.keys(r.out)[0];
        return `<button class="btn" data-craft="${k}" ${ok ? '' : 'disabled'} title="${esc(ingredientsText(D.items, r.in))}">` +
          `<b>${esc(D.items[out].name)}</b> x${r.out[out]}<br><small>${esc(ingredientsText(D.items, r.in))} &middot; ${r.time}s</small></button>`;
      }).join('');
      const q = p.queue.map((c, i) => `<button class="btn" data-cancel="${i}">${esc(D.items[Object.keys(D.recipes[c.recipe].out)[0]].name)} ${c.left.toFixed(1)}s &times;</button>`).join(' ');
      const hint = interaction.slot >= 0 ? `Click an item to assign it to hotbar slot ${interaction.slot + 1}.` : 'Select a hotbar slot first, then click an item to assign it.';
      return `<h2>Inventory</h2><div class="grid-slots">${inv}</div>` +
        `<p style="opacity:.7;font-size:12px">${hint} Shift-click a recipe to craft 5.</p>` +
        `<h3>Crafting</h3><div class="recipes">${rec}</div>` + (q ? `<h3>Queue</h3>${q}` : '');
    },
    onClick(t, ev) {
      const p = game.player;
      const inv = t.closest('[data-inv]'), cr = t.closest('[data-craft]'), ca = t.closest('[data-cancel]');
      if (inv) {
        const s = p.inv.slots[+inv.dataset.inv];
        if (s && interaction.slot >= 0) p.hotbar[interaction.slot] = s.item;
      } else if (cr) {
        p.craft(game.world, cr.dataset.craft, ev && ev.shiftKey ? 5 : 1);
      } else if (ca) p.cancelCraft(+ca.dataset.cancel);
    },
  };
}
