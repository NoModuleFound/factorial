// Runner (belt) simulation. One lane per tile, items spaced GAP apart, positions 0..1 along the tile.
import { DX, DY } from './grid.js';

export const GAP = 0.25;              // 4 items per tile

export class BeltSystem {
  constructor(world) {
    this.world = world;
    this.order = [];                  // belts sorted downstream-first
    this.dirty = true;
  }

  /** Recompute next links, input direction (for curves) and update order. */
  rebuild() {
    const w = this.world;
    const belts = [];
    for (const e of w.entities.values()) if (e.type === 'belt') belts.push(e);
    for (const b of belts) {
      const n = w.entityAt(b.x + DX[b.dir], b.y + DY[b.dir]);
      b.next = n && n.type === 'belt' && n.dir !== (b.dir + 2) % 4 ? n : null;
    }
    for (const b of belts) {
      const behind = w.entityAt(b.x - DX[b.dir], b.y - DY[b.dir]);
      if (behind && behind.type === 'belt' && behind.next === b) { b.inDir = b.dir; continue; }
      b.inDir = b.dir;
      let feeders = 0, fd = b.dir;
      for (let d = 0; d < 4; d++) {
        if (d === b.dir || d === (b.dir + 2) % 4) continue;
        const s = w.entityAt(b.x - DX[d], b.y - DY[d]);
        if (s && s.type === 'belt' && s.next === b) { feeders++; fd = d; }
      }
      if (feeders === 1) b.inDir = fd;     // a curve
    }
    // Downstream-first ordering so compressed lines move without a one-tick lag.
    const seen = new Set();
    const order = [];
    const upstream = new Map();
    for (const b of belts) if (b.next) {
      if (!upstream.has(b.next.id)) upstream.set(b.next.id, []);
      upstream.get(b.next.id).push(b);
    }
    const visit = (start) => {
      const stack = [start];
      while (stack.length) {
        const b = stack.pop();
        if (seen.has(b.id)) continue;
        seen.add(b.id); order.push(b);
        for (const u of upstream.get(b.id) || []) stack.push(u);
      }
    };
    for (const b of belts) if (!b.next) visit(b);
    for (const b of belts) visit(b);   // loops
    this.order = order;
    this.dirty = false;
  }

  update(dt) {
    if (this.dirty) this.rebuild();
    const order = this.order;
    for (let k = 0; k < order.length; k++) {
      const b = order[k];
      const items = b.items;
      if (items.length === 0) continue;
      const step = b.def.speed * dt;
      const n = b.next;
      const entry = n ? entryPos(b, n) : 0;
      let frontLimit = 1;
      if (n && entry === 0) frontLimit = n.items.length ? 1 + n.items[0].pos - GAP : 2;
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        const limit = i === items.length - 1 ? frontLimit : items[i + 1].pos - GAP;
        if (limit > it.pos) it.pos = Math.min(it.pos + step, limit);
      }
      const front = items[items.length - 1];
      if (front.pos >= 1 && n) {
        const p = entry + (front.pos - 1);
        if (canInsert(n, p)) {
          items.pop();
          front.pos = p;
          insertSorted(n.items, front);
        } else if (front.pos > 1) {
          front.pos = 1;
        }
      }
    }
  }
}

/** Straight feed or curve enters at 0, a side-load enters mid-tile. */
function entryPos(from, to) {
  return to.inDir === from.dir ? 0 : 0.5;
}

export function canInsert(belt, pos) {
  const items = belt.items;
  if (items.length >= 5) return false;
  for (let i = 0; i < items.length; i++) if (Math.abs(items[i].pos - pos) < GAP - 1e-6) return false;
  return pos >= 0;
}

export function insertSorted(items, it) {
  let i = items.length;
  while (i > 0 && items[i - 1].pos > it.pos) i--;
  items.splice(i, 0, it);
}

/** Put an item on a belt at a position; returns success. */
export function beltInsert(belt, item, pos = 0.5) {
  if (!canInsert(belt, pos)) return false;
  insertSorted(belt.items, { item, pos });
  return true;
}

/** Take the front-most item matching pred; returns item name or null. */
export function beltTake(belt, pred) {
  const items = belt.items;
  for (let i = items.length - 1; i >= 0; i--) {
    if (!pred || pred(items[i].item)) return items.splice(i, 1)[0].item;
  }
  return null;
}
