// Save/load the game to localStorage (autosave + manual). Uses the sim's toJSON/fromJSON.
import { store } from './storage.js';
import { Game } from '../sim/game.js';

export class SaveManager {
  constructor(key, data, events) { this.key = key; this.data = data; this.events = events; }

  hasSave() { return !!store.get(this.key, null); }

  save(game, quiet = false) {
    const ok = store.set(this.key, game.toJSON());
    if (!quiet) this.events.emit('toast', ok ? 'Game saved' : 'Could not save (storage is full?)');
    return ok;
  }

  /** Returns a Game or null if there is no usable save. */
  load() {
    const o = store.get(this.key, null);
    if (!o) return null;
    try { return Game.fromJSON(o, this.data, this.events); } catch (e) {
      console.warn('save load failed', e);
      this.events.emit('toast', 'Save could not be loaded');
      return null;
    }
  }

  clear() { store.del(this.key); }
}
