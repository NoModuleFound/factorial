// Player actions on the world: build with a ghost, hand-mine/fell, remove buildings, open machines.
// Mutates the simulation only through its public API (world.place/remove, player.mine, inventories).
import { footprint } from '../sim/grid.js';

export class Interaction {
  constructor({ game, view, input, events }) {
    this.game = game; this.view = view; this.input = input; this.events = events;
    this.slot = 0;            // selected hotbar slot, -1 = empty hand
    this.dir = 0;
    this.hover = null;        // { tx, ty, x, z }
    this.prompt = '';
  }

  get handItem() {
    const it = this.slot >= 0 ? this.game.player.hotbar[this.slot] : null;
    return it && this.game.player.inv.count(it) > 0 ? it : null;
  }

  buildKind() {
    const it = this.handItem;
    return it && this.game.data.items[it].places ? this.game.data.items[it].places : null;
  }

  /** Called once per frame before the sim ticks. */
  frame(dt) {
    const inp = this.input, g = this.game, pl = g.player;
    for (let i = 1; i <= 9; i++) if (inp.take('slot' + i)) this.slot = this.slot === i - 1 ? -1 : i - 1;
    if (inp.take('clear')) this.slot = -1;
    if (inp.take('rotate')) this.dir = (this.dir + 1) % 4;
    this.updateHover();
    const kind = this.buildKind();
    const h = this.hover;
    this.prompt = '';
    if (kind && h) this.buildMode(kind, h, inp);
    else {
      this.view.ghost.hide();
      if (h) this.handMode(h, inp, dt);
    }
    if (inp.take('remove') && h) this.removeAt(h.tx, h.ty);
    if (inp.take('interact')) {
      const e = h && g.world.entityAt(h.tx, h.ty);
      if (e && pl.canReach(h.tx, h.ty)) this.events.emit('ui:openMachine', e);
      else this.events.emit('toast', 'Nothing to use here');
    }
  }

  updateHover() {
    const inp = this.input;
    const touch = inp.device === 'touch';
    if (touch) {
      if (inp.take('tap')) this.touchPoint = { x: inp.mouse.x, y: inp.mouse.y };
      if (!this.touchPoint) { this.hover = null; return; }
      const p = this.view.pick(this.touchPoint.x, this.touchPoint.y);
      this.hover = p ? { tx: Math.floor(p.x), ty: Math.floor(p.z), x: p.x, z: p.z } : null;
      return;
    }
    if (!inp.mouse.inside) { this.hover = null; return; }
    const p = this.view.pick(inp.mouse.x, inp.mouse.y);
    this.hover = p ? { tx: Math.floor(p.x), ty: Math.floor(p.z), x: p.x, z: p.z } : null;
  }

  buildMode(kind, h, inp) {
    const g = this.game, def = g.data.machines[kind];
    const [w, hh] = footprint(def.size, this.dir);
    const x = Math.round(h.x - w / 2), y = Math.round(h.z - hh / 2);
    const err = g.world.placeError(kind, x, y, this.dir) || (g.player.canReach(x + (w >> 1), y + (hh >> 1)) ? null : 'Too far away');
    this.view.ghost.show(kind, def, x, y, this.dir, this.view.heightAt(x + w / 2, y + hh / 2), !err);
    this.prompt = err || `LMB place ${g.data.items[this.handItem].name}   R rotate   Q empty hand`;
    const want = inp.take('use') || (inp.mouse.left && (kind === 'runner' || kind === 'fast_runner'));
    if (!want || err) return;
    const e = g.world.place(kind, x, y, this.dir);
    if (e) { g.player.inv.remove(this.handItem, 1); this.events.emit('sfx', 'place'); }
  }

  handMode(h, inp, dt) {
    const g = this.game, w = g.world, pl = g.player;
    const e = w.entityAt(h.tx, h.ty);
    const tree = !e && w.treeAt(h.tx, h.ty);
    const dep = !e && !tree && w.depositAt(h.tx, h.ty);
    if (inp.take('use') && e) { this.events.emit('ui:openMachine', e); return; }
    if (e) this.prompt = `${g.data.items[e.kind].name}: E or click to open, RMB remove`;
    else if (tree) this.prompt = 'Tree: hold LMB to fell (timber)';
    else if (dep) this.prompt = `${g.data.items[dep.res].name} deposit (${dep.amount}): hold LMB to mine`;
    const holding = inp.mouse.left || (inp.device === 'touch' && this.touchPoint);
    if ((tree || dep) && holding) {
      if (!pl.mine(w, h.tx, h.ty, dt)) this.prompt = 'Too far away';
    } else pl.mining = null;
  }

  removeAt(tx, ty) {
    const g = this.game, e = g.world.entityAt(tx, ty), pl = g.player;
    if (!e) return;
    if (!pl.canReach(tx, ty)) { this.events.emit('toast', 'Too far away'); return; }
    const give = (it, n = 1) => { if (it && n > 0) pl.inv.add(it, n); };
    give(e.kind);
    if (e.items) for (const it of e.items) give(it.item);
    if (e.inv) for (const s of e.inv.slots) if (s) give(s.item, s.count);
    for (const bag of [e.input, e.output]) if (bag) for (const k in bag) give(k, bag[k]);
    if (e.hand) give(e.hand);
    if (e.held) give(e.held);
    if (e.fuelCount) give(e.fuelItem, e.fuelCount);
    g.world.remove(e);
    this.events.emit('sfx', 'remove');
  }
}
