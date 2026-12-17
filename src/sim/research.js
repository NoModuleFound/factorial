// Research state: researched set, current tech, progress in journal units. Pure.

export class Research {
  constructor(tech, events) {
    this.tech = tech;
    this.events = events;
    this.done = new Set(Object.keys(tech).filter((k) => tech[k].researched));
    this.current = null;
    this.units = 0;
    this.unlockedRecipes = new Set();
    this.refreshUnlocks();
  }

  refreshUnlocks() {
    this.unlockedRecipes.clear();
    for (const k of this.done) for (const r of this.tech[k].unlocks) this.unlockedRecipes.add(r);
  }

  available(k) {
    const t = this.tech[k];
    return !this.done.has(k) && t.requires.every((r) => this.done.has(r));
  }

  start(k) {
    if (!this.available(k)) return false;
    if (this.current !== k) { this.current = k; this.units = 0; }
    this.events.emit('research:start', k);
    return true;
  }

  /** Seconds of work per journal for a tech (1 station at speed 1). */
  unitTime(k) {
    const t = this.tech[k];
    return t.cost > 0 ? Math.max(0.5, t.time / t.cost) : 1;
  }

  addUnit() {
    if (!this.current) return;
    this.units++;
    const t = this.tech[this.current];
    if (this.units >= t.cost) {
      const k = this.current;
      this.done.add(k);
      this.current = null; this.units = 0;
      this.refreshUnlocks();
      this.events.emit('research:done', k);
    }
  }

  progress() {
    if (!this.current) return 0;
    return this.units / this.tech[this.current].cost;
  }

  has(effect) {
    for (const k of this.done) if (this.tech[k].effect && this.tech[k].effect[effect]) return true;
    return false;
  }

  toJSON() { return { done: [...this.done], current: this.current, units: this.units }; }

  load(o) {
    if (!o) return;
    this.done = new Set(o.done); this.current = o.current; this.units = o.units || 0;
    this.refreshUnlocks();
  }
}
