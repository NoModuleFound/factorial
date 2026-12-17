// Machine panel: status, power, temperature, recipe choice, contents; take output / add fuel.
import { esc, slotHTML } from './dom.js';
import { insert } from '../sim/ports.js';

export function machinePanel(game, e) {
  const D = game.data;
  const bag = (o) => Object.entries(o || {}).filter(([, n]) => n > 0).map(([k, n]) => slotHTML(D.items, k, n)).join('') || '<i style="opacity:.5">empty</i>';
  return {
    id: 'machine:' + e.id,
    alive: () => game.world.entities.has(e.id),
    render() {
      const name = D.items[e.kind].name;
      const pf = e.net ? Math.round((e.powerFactor ?? 1) * 100) + '%' : (e.def.power > 0 ? 'not connected' : '-');
      let h = `<h2>${esc(name)}</h2><div>Power: ${pf} &nbsp; Frost speed: ${Math.round((e.frost ?? 1) * 100)}%` +
        (e.temp !== undefined ? ` (${e.temp.toFixed(0)} C)` : '') + ` &nbsp; ${e.working ? 'working' : 'idle'}</div>`;
      if (e.progress !== undefined) h += `<div class="meter"><i style="width:${Math.min(100, e.progress * 100)}%"></i></div>`;
      if (e.type === 'crafter') {
        if (e.def.category === 'bench') {
          const opts = Object.keys(D.recipes).filter((k) => !D.recipes[k].in_machine && game.world.isUnlocked(k));
          h += '<h3>Recipe</h3><div class="recipes">' + opts.map((k) => `<button class="btn ${e.recipe === k ? 'on' : ''}" data-recipe="${k}">${esc(D.items[Object.keys(D.recipes[k].out)[0]].name)}</button>`).join('') + '</div>';
        } else h += `<div>Recipe: ${e.recipe ? esc(D.items[Object.keys(D.recipes[e.recipe].out)[0]].name) : 'auto (insert ore)'}</div>`;
        h += `<h3>Input</h3><div class="grid-slots">${bag(e.input)}</div><h3>Output</h3><div class="grid-slots" data-take="1">${bag(e.output)}</div>`;
        h += '<button class="btn" data-takeall="1">Take output</button> <button class="btn" data-feed="1">Insert from inventory</button>';
      } else if (e.type === 'storage') {
        h += `<h3>Contents</h3><div class="grid-slots">${e.inv.slots.map((s) => slotHTML(D.items, s && s.item, s && s.count)).join('')}</div>` +
          '<button class="btn" data-takeall="1">Take all</button>';
      } else if (e.type === 'burner_gen' || e.type === 'heater') {
        h += `<div>Fuel: ${e.fuelCount} ${e.fuelItem ? esc(D.items[e.fuelItem].name) : ''}</div><button class="btn" data-fuel="1">Add peat / timber</button>`;
      } else if (e.type === 'lab' || e.type === 'beacon') {
        h += `<h3>Input</h3><div class="grid-slots">${bag(e.input)}</div><button class="btn" data-feed="1">Insert from inventory</button>`;
        if (e.type === 'beacon') h += `<div>Charge ${game.world.beacon.charge}/${game.world.beacon.goal} (needs full power)</div>`;
        else h += `<div>Researching: ${game.research.current ? esc(D.tech[game.research.current].name) : 'nothing (press T)'}</div>`;
      } else if (e.type === 'wind_gen') h += `<div>Output: ${Math.round(e.output)} kW (wind ${Math.round(game.climate.wind * 100)}%)</div>`;
      else if (e.type === 'storage_power') h += `<div>Stored: ${Math.round(e.stored)} / ${e.def.capacity} kJ</div>`;
      return h;
    },
    onClick(t) {
      const inv = game.player.inv;
      if (t.closest('[data-recipe]')) {
        const k = t.closest('[data-recipe]').dataset.recipe;
        for (const it in e.input) inv.add(it, e.input[it]);
        e.recipe = k; e.input = {}; e.progress = 0;
      } else if (t.closest('[data-takeall]')) {
        if (e.output) for (const k in e.output) { e.output[k] -= inv.add(k, e.output[k]); }
        if (e.inv) for (const s of e.inv.slots) if (s) e.inv.remove(s.item, inv.add(s.item, s.count));
      } else if (t.closest('[data-fuel]')) {
        for (const f of ['peat', 'timber']) while (inv.count(f) > 0 && insert(game.world, e, f)) inv.remove(f, 1);
      } else if (t.closest('[data-feed]')) {
        for (const s of [...inv.slots]) {
          if (!s) continue;
          const it = s.item;
          while (inv.count(it) > 0 && insert(game.world, e, it)) inv.remove(it, 1);
        }
      }
    },
  };
}
