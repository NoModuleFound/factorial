// Per-type machine updates: drills, crafters (kiln/bench), labs, heaters, beacon. Pure.
import { frontTile } from './grid.js';
import { insert } from './ports.js';

const OUT_CAP_MULT = 2;      // crafters stop when output holds 2 batches

export function updateMachines(world, dt) {
  for (const e of world.machines) {
    const eff = (e.powerFactor ?? 1) * (e.frost ?? 1);
    switch (e.type) {
      case 'drill': drill(world, e, dt, eff); break;
      case 'crafter': crafter(world, e, dt, eff); break;
      case 'lab': lab(world, e, dt, eff); break;
      case 'heater': heater(world, e, dt); break;
      case 'beacon': beacon(world, e, dt); break;
      default: break;
    }
  }
}

function drill(world, e, dt, eff) {
  if (e.held) {
    const [tx, ty] = frontTile(e);
    const t = world.entityAt(tx, ty);
    if (t && insert(world, t, e.held, 0.5)) e.held = null;
  }
  const tile = world.nextDepositTile(e);
  e.wants = !e.held && !!tile;
  e.working = e.wants && eff > 0;
  if (!e.working) return;
  e.progress += dt * e.def.rate * eff;
  if (e.progress >= 1) {
    e.progress -= 1;
    e.held = world.mineDeposit(tile);
  }
}

function crafter(world, e, dt, eff) {
  const r = e.recipe && world.data.recipes[e.recipe];
  if (!r) { e.wants = e.working = false; return; }
  if (e.progress === 0) {
    let ok = true;
    for (const k in r.in) if ((e.input[k] || 0) < r.in[k]) { ok = false; break; }
    for (const k in r.out) if ((e.output[k] || 0) >= r.out[k] * OUT_CAP_MULT) { ok = false; break; }
    if (!ok) { e.wants = e.working = false; return; }
    for (const k in r.in) e.input[k] -= r.in[k];
    e.progress = 1e-9;
  }
  e.wants = true;
  e.working = eff > 0;
  e.progress += (dt * e.def.speed * eff) / r.time;
  if (e.progress >= 1) {
    for (const k in r.out) { e.output[k] = (e.output[k] || 0) + r.out[k]; world.count(k, r.out[k]); }
    e.progress = 0;
    world.stats.crafted++;
  }
}

function lab(world, e, dt, eff) {
  const res = world.research;
  const cur = res.current;
  e.wants = !!cur && ((e.input.journal || 0) > 0 || e.progress > 0);
  e.working = e.wants && eff > 0;
  if (!e.working) return;
  if (e.progress === 0) { e.input.journal--; e.progress = 1e-9; }
  const unit = res.unitTime(cur);
  e.progress += (dt * e.def.speed * eff) / unit;
  if (e.progress >= 1) { e.progress = 0; res.addUnit(); }
}

function heater(world, e, dt) {
  if (e.burn <= 0 && e.fuelCount > 0) { e.fuelCount--; e.burn = 1; }
  e.working = e.burn > 0;
  if (e.working) e.burn -= dt * e.def.burnRate;
}

/** M3: the beacon charges only at full power, eating 1 relay + 1 journal per 2 s of charge. */
function beacon(world, e, dt) {
  const b = world.beacon;
  e.wants = (e.input.relay || 0) > 0 && (e.input.journal || 0) > 0 || e.progress > 0;
  e.working = e.wants && (e.powerFactor ?? 0) >= 0.999;
  if (!e.working) return;
  if (e.progress === 0) { e.input.relay--; e.input.journal--; e.progress = 1e-9; }
  e.progress += dt / 2;
  if (e.progress >= 1) {
    e.progress = 0;
    b.charge = Math.min(b.goal, b.charge + 1);
    if (b.charge >= b.goal && !b.done) { b.done = true; world.events.emit('beacon:done'); }
  }
}
