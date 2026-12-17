// localStorage helpers and settings persistence. Never throws.

export const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  },
  del(key) { try { localStorage.removeItem(key); } catch { /* ignore */ } },
};

const DEFAULT_SETTINGS = { quality: 'auto', volume: 0.8, panSens: 1 };

export class Settings {
  constructor(key) {
    this.key = key;
    this.values = { ...DEFAULT_SETTINGS, ...store.get(key, {}) };
  }
  get(k) { return this.values[k]; }
  set(k, v) { this.values[k] = v; store.set(this.key, this.values); }
}
