// Slot inventory with per-item stack limits. Pure data + methods.

export class Inventory {
  /** @param {number} size slot count  @param {object} items items.json table */
  constructor(size, items) {
    this.items = items;
    this.slots = new Array(size).fill(null);
  }

  stackOf(item) { return (this.items[item] && this.items[item].stack) || 50; }

  count(item) {
    let n = 0;
    for (const s of this.slots) if (s && s.item === item) n += s.count;
    return n;
  }

  /** How many of `item` would fit. */
  room(item) {
    const st = this.stackOf(item);
    let n = 0;
    for (const s of this.slots) n += s ? (s.item === item ? st - s.count : 0) : st;
    return n;
  }

  /** Add up to n; returns how many were added. */
  add(item, n = 1) {
    let left = n;
    const st = this.stackOf(item);
    for (const s of this.slots) {
      if (left <= 0) break;
      if (s && s.item === item && s.count < st) {
        const k = Math.min(left, st - s.count); s.count += k; left -= k;
      }
    }
    for (let i = 0; i < this.slots.length && left > 0; i++) {
      if (!this.slots[i]) {
        const k = Math.min(left, st); this.slots[i] = { item, count: k }; left -= k;
      }
    }
    return n - left;
  }

  /** Remove up to n; returns how many were removed. */
  remove(item, n = 1) {
    let left = n;
    for (let i = this.slots.length - 1; i >= 0 && left > 0; i--) {
      const s = this.slots[i];
      if (s && s.item === item) {
        const k = Math.min(left, s.count); s.count -= k; left -= k;
        if (s.count === 0) this.slots[i] = null;
      }
    }
    return n - left;
  }

  hasAll(map, times = 1) {
    for (const k in map) if (this.count(k) < map[k] * times) return false;
    return true;
  }

  /** First non-empty item, optionally matching a predicate. */
  firstItem(pred) {
    for (const s of this.slots) if (s && (!pred || pred(s.item))) return s.item;
    return null;
  }

  isEmpty() { return this.slots.every((s) => !s); }

  toJSON() { return this.slots.map((s) => (s ? [s.item, s.count] : 0)); }

  load(arr) {
    this.slots = this.slots.map((_, i) => (arr && arr[i] ? { item: arr[i][0], count: arr[i][1] } : null));
  }
}
