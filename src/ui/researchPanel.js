// Research panel: the tech tree as a list grouped by state; click to research.
import { esc } from './dom.js';

export function researchPanel(game) {
  const T = game.data.tech, R = game.research;
  return {
    id: 'research',
    render() {
      const card = (k, state) => {
        const t = T[k];
        const req = t.requires.map((r) => T[r].name).join(', ') || 'none';
        const prog = R.current === k ? ` ${Math.round(R.progress() * 100)}%` : '';
        return `<button class="btn ${R.current === k ? 'on' : ''}" data-tech="${k}" ${state === 'avail' ? '' : 'disabled'}>` +
          `<b>${esc(t.name)}</b>${prog}<small>${t.cost} journals &middot; needs: ${esc(req)}</small>` +
          `<small>unlocks: ${esc(t.unlocks.map((u) => game.data.items[u] ? game.data.items[u].name : u).join(', ') || (t.effect ? 'frost resistance' : '-'))}</small></button>`;
      };
      const keys = Object.keys(T);
      const avail = keys.filter((k) => R.available(k)), done = keys.filter((k) => R.done.has(k)), locked = keys.filter((k) => !R.done.has(k) && !R.available(k));
      return '<h2>Research</h2><p style="font-size:12px;opacity:.75">Field Stations consume Field Journals to research the selected technology.</p>' +
        `<h3>Available</h3><div class="tech">${avail.map((k) => card(k, 'avail')).join('') || '-'}</div>` +
        `<h3>Locked</h3><div class="tech">${locked.map((k) => card(k, 'locked')).join('') || '-'}</div>` +
        `<h3>Done</h3><div class="tech">${done.map((k) => card(k, 'done')).join('')}</div>`;
    },
    onClick(t) {
      const b = t.closest('[data-tech]');
      if (b) R.start(b.dataset.tech);
    },
  };
}
