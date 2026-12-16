// Player state the simulation owns: position, inventory, hand crafting queue, hand mining. Pure.
import { Inventory } from './inventory.js';

export const START_KIT = {
  peat_engine: 1, peat: 30, drill: 3, kiln: 2, runner: 40, arm: 4, post: 8, crate: 2,
  brazier: 1, station: 1, timber: 10, iron_bar: 10, fieldstone: 10,
};
const MINE_TIME = 1.0;
const FELL_TIME = 1.6;
const REACH = 6;

export class PlayerState {
  constructor(data) {
    this.data = data;
    this.x = 0.5; this.y = 2.5; this.facing = 0; this.speed = 0;
    this.inv = new Inventory(40, data.items);
    this.queue = [];          // [{ recipe, left }]
    this.mining = null;       // { x, y, t }
    this.hotbar = ['runner', 'drill', 'kiln', 'arm', 'post', 'crate', 'peat_engine', 'brazier', 'station'];
  }

  giveStartKit() { for (const k in START_KIT) this.inv.add(k, START_KIT[k]); }

  canReach(x, y) { return Math.hypot(x + 0.5 - this.x, y + 0.5 - this.y) <= REACH; }

  canCraft(world, rk, n = 1) {
    const r = this.data.recipes[rk];
    return !!r && !r.in_machine && world.isUnlocked(rk) && this.inv.hasAll(r.in, n);
  }

  /** Queue n crafts; ingredients are taken immediately. */
  craft(world, rk, n = 1) {
    let made = 0;
    while (made < n && this.canCraft(world, rk)) {
      const r = this.data.recipes[rk];
      for (const k in r.in) this.inv.remove(k, r.in[k]);
      this.queue.push({ recipe: rk, left: r.time });
      made++;
    }
    return made;
  }

  cancelCraft(i) {
    const q = this.queue.splice(i, 1)[0];
    if (!q) return;
    const r = this.data.recipes[q.recipe];
    for (const k in r.in) this.inv.add(k, r.in[k]);
  }

  /** Hand mining or felling at a tile; call every tick while held. Returns true while busy. */
  mine(world, x, y, dt) {
    if (!this.canReach(x, y)) { this.mining = null; return false; }
    const tree = world.treeAt(x, y);
    const dep = tree ? null : world.depositAt(x, y);
    if (!tree && !dep) { this.mining = null; return false; }
    if (!this.mining || this.mining.x !== x || this.mining.y !== y) this.mining = { x, y, t: 0, total: tree ? FELL_TIME : MINE_TIME };
    this.mining.t += dt;
    if (this.mining.t >= this.mining.total) {
      this.mining.t = 0;
      if (tree) { world.fellTree(x, y); this.inv.add('timber', 4); world.count('timber', 4); this.mining = null; }
      else { const res = world.mineDeposit({ x, y }); if (res) this.inv.add(res, 1); }
    }
    return true;
  }

  /** Advance hand crafting; returns the recipe key when a craft finishes this tick. */
  update(dt, events) {
    const q = this.queue[0];
    if (!q) return null;
    q.left -= dt;
    if (q.left <= 0) {
      this.queue.shift();
      const r = this.data.recipes[q.recipe];
      for (const k in r.out) this.inv.add(k, r.out[k]);
      events.emit('craft:done', q.recipe);
      return q.recipe;
    }
    return null;
  }

  toJSON() { return { x: this.x, y: this.y, inv: this.inv.toJSON(), queue: this.queue, hotbar: this.hotbar }; }
  load(o) { this.x = o.x; this.y = o.y; this.inv.load(o.inv); this.queue = o.queue || []; if (o.hotbar) this.hotbar = o.hotbar; }
}
