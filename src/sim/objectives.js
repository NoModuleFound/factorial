// Objectives: an ordered list of goals (src/data/objectives.json) checked against the game state.
// Pure: reads the world, emits 'objective:done' when the current goal is met, saves its index.
const CHECK_PERIOD = 0.5;     // seconds between checks

/** Progress of one goal as [have, need] (need 1 for yes/no goals). */
export function progressOf(goal, game) {
  const w = game.world, c = goal.when;
  switch (c.type) {
    case 'place': {
      let n = 0;
      for (const e of w.entities.values()) {
        if (e.kind !== c.kind) continue;
        if (c.fueled && !(e.fuelCount > 0 || e.energy > 0)) continue;
        if (c.working && !e.working) continue;
        if (c.powered && !((e.powerFactor ?? 0) > 0)) continue;
        n++;
      }
      return [Math.min(n, c.n || 1), c.n || 1];
    }
    case 'powered': {
      for (const e of [...w.machines, ...w.arms]) if (e.def.power > 0 && (e.powerFactor ?? 0) > 0) return [1, 1];
      return [0, 1];
    }
    case 'produced': return [Math.min(w.stats.produced[c.item] || 0, c.n), c.n];
    case 'research': return [game.research.done.has(c.tech) ? 1 : 0, 1];
    case 'beacon': return [Math.min(w.beacon.charge, w.beacon.goal), w.beacon.goal];
    default: return [0, 1];
  }
}

export class Objectives {
  constructor(list = [], events) {
    this.list = list; this.events = events;
    this.index = 0;
    this.clock = 0;
  }

  get current() { return this.list[this.index] || null; }
  get done() { return this.index >= this.list.length; }

  /** Check the current goal (and any later ones already met) a few times per second. */
  update(dt, game, force = false) {
    this.clock += dt;
    if (!force && this.clock < CHECK_PERIOD) return;
    this.clock = 0;
    while (this.current) {
      const [have, need] = progressOf(this.current, game);
      if (have < need) break;
      const goal = this.current;
      this.index++;
      this.events.emit('objective:done', { goal, index: this.index, total: this.list.length });
    }
  }

  toJSON() { return { index: this.index }; }
  load(o) { this.index = Math.min(o?.index || 0, this.list.length); }
}
