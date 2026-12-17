// Item exchange with entities: what an entity accepts, inserting, and taking output. Pure.
import { beltInsert, beltTake, canInsert } from './belts.js';

const FUEL_CAP = 10;
const LAB_CAP = 10;
const BEACON_CAP = 20;

/** Recipe a kiln would pick for this input item (or null). */
export function kilnRecipeFor(world, item) {
  const R = world.data.recipes;
  for (const k in R) {
    const r = R[k];
    if (r.in_machine === 'kiln' && r.in[item] && world.isUnlocked(k)) return k;
  }
  return null;
}

export function accepts(world, e, item) {
  const items = world.data.items;
  switch (e.type) {
    case 'belt': return canInsert(e, 0.5);
    case 'storage': return e.inv.room(item) > 0;
    case 'crafter': {
      let rk = e.recipe;
      if (!rk && e.def.category === 'kiln') rk = kilnRecipeFor(world, item);
      if (!rk) return false;
      if (e.def.category === 'kiln' && e.recipe && !world.data.recipes[e.recipe].in[item]) {
        const busy = Object.values(e.input).some((n) => n > 0) || e.progress > 0;
        if (busy) return false;
        rk = kilnRecipeFor(world, item);
        if (!rk) return false;
      }
      const need = world.data.recipes[rk].in[item];
      return !!need && (e.input[item] || 0) < need * 2;
    }
    case 'lab': return item === 'journal' && (e.input.journal || 0) < LAB_CAP;
    case 'burner_gen':
    case 'heater': return !!(items[item] && items[item].fuel) && e.fuelCount < FUEL_CAP;
    case 'beacon': return (item === 'relay' || item === 'journal') && (e.input[item] || 0) < BEACON_CAP;
    default: return false;
  }
}

export function insert(world, e, item, pos = 0.5) {
  if (e.type === 'belt') return beltInsert(e, item, pos);
  if (!accepts(world, e, item)) return false;
  switch (e.type) {
    case 'storage': return e.inv.add(item, 1) === 1;
    case 'crafter':
      if (e.def.category === 'kiln') {
        const rk = e.recipe && world.data.recipes[e.recipe].in[item] ? e.recipe : kilnRecipeFor(world, item);
        if (rk !== e.recipe) { e.recipe = rk; e.input = {}; }
      }
      e.input[item] = (e.input[item] || 0) + 1;
      return true;
    case 'lab':
    case 'beacon':
      e.input[item] = (e.input[item] || 0) + 1;
      return true;
    case 'burner_gen':
    case 'heater':
      e.fuelCount++; e.fuelItem = item;
      return true;
    default: return false;
  }
}

/** Take one output item matching pred; returns the item or null. */
export function take(world, e, pred) {
  switch (e.type) {
    case 'belt': return beltTake(e, pred);
    case 'storage': {
      const it = e.inv.firstItem(pred);
      if (it) e.inv.remove(it, 1);
      return it;
    }
    case 'crafter': {
      for (const it in e.output) {
        if (e.output[it] > 0 && (!pred || pred(it))) { e.output[it]--; return it; }
      }
      return null;
    }
    default: return null;
  }
}

/** Peek what take() would return, without removing. */
export function peek(world, e, pred) {
  switch (e.type) {
    case 'belt':
      for (let i = e.items.length - 1; i >= 0; i--) if (!pred || pred(e.items[i].item)) return e.items[i].item;
      return null;
    case 'storage': return e.inv.firstItem(pred);
    case 'crafter':
      for (const it in e.output) if (e.output[it] > 0 && (!pred || pred(it))) return it;
      return null;
    default: return null;
  }
}
