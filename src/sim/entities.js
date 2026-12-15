// Entity construction: per-type initial state. Pure.
import { footprint } from './grid.js';
import { Inventory } from './inventory.js';

export function createEntity(data, id, kind, x, y, dir) {
  const def = data.machines[kind];
  if (!def) throw new Error('unknown building ' + kind);
  const [w, h] = footprint(def.size, dir);
  const e = { id, kind, type: def.type, def, x, y, w, h, dir, net: null, powerFactor: 1, frost: 1, wants: false, working: false };
  switch (def.type) {
    case 'belt': e.items = []; e.next = null; e.inDir = dir; break;
    case 'arm': e.phase = 0; e.hand = null; break;
    case 'drill': e.progress = 0; e.held = null; e.tiles = []; break;
    case 'crafter': e.recipe = null; e.input = {}; e.output = {}; e.progress = 0; break;
    case 'storage': e.inv = new Inventory(def.slots, data.items); break;
    case 'lab': case 'beacon': e.input = {}; e.progress = 0; break;
    case 'burner_gen': e.fuelCount = 0; e.fuelItem = null; e.energy = 0; break;
    case 'heater': e.fuelCount = 0; e.fuelItem = null; e.burn = 0; break;
    case 'wind_gen': e.output = 0; e.highGround = false; break;
    case 'storage_power': e.stored = 0; break;
    default: break;
  }
  return e;
}

/** Serialisable per-entity state (positions and inventories). */
export function entityToJSON(e) {
  const o = { k: e.kind, x: e.x, y: e.y, d: e.dir };
  switch (e.type) {
    case 'belt': o.items = e.items.map((i) => [i.item, +i.pos.toFixed(3)]); break;
    case 'arm': o.hand = e.hand; o.phase = e.phase; break;
    case 'drill': o.held = e.held; o.progress = e.progress; break;
    case 'crafter': o.recipe = e.recipe; o.input = e.input; o.output = e.output; o.progress = e.progress; break;
    case 'storage': o.inv = e.inv.toJSON(); break;
    case 'lab': case 'beacon': o.input = e.input; o.progress = e.progress; break;
    case 'burner_gen': o.fuel = [e.fuelCount, e.fuelItem, e.energy]; break;
    case 'heater': o.fuel = [e.fuelCount, e.fuelItem, e.burn]; break;
    case 'storage_power': o.stored = e.stored; break;
    default: break;
  }
  return o;
}

export function entityLoad(e, o) {
  switch (e.type) {
    case 'belt': e.items = (o.items || []).map(([item, pos]) => ({ item, pos })); break;
    case 'arm': e.hand = o.hand || null; e.phase = o.phase || 0; break;
    case 'drill': e.held = o.held || null; e.progress = o.progress || 0; break;
    case 'crafter': e.recipe = o.recipe || null; e.input = o.input || {}; e.output = o.output || {}; e.progress = o.progress || 0; break;
    case 'storage': e.inv.load(o.inv); break;
    case 'lab': case 'beacon': e.input = o.input || {}; e.progress = o.progress || 0; break;
    case 'burner_gen': [e.fuelCount, e.fuelItem, e.energy] = o.fuel || [0, null, 0]; break;
    case 'heater': [e.fuelCount, e.fuelItem, e.burn] = o.fuel || [0, null, 0]; break;
    case 'storage_power': e.stored = o.stored || 0; break;
    default: break;
  }
}
