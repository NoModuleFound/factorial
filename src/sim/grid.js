// Grid helpers: directions, keys, footprints. Pure.

export const DX = [1, 0, -1, 0];   // dir 0 east(+x), 1 south(+y), 2 west, 3 north
export const DY = [0, 1, 0, -1];
export const OFFSET = 32768;

export const key = (x, y) => (x + OFFSET) * 65536 + (y + OFFSET);
export const keyX = (k) => Math.floor(k / 65536) - OFFSET;
export const keyY = (k) => (k % 65536) - OFFSET;

/** Width/height of a footprint after rotation (dir 1/3 swap axes). */
export function footprint(size, dir) {
  return dir % 2 === 0 ? [size[0], size[1]] : [size[1], size[0]];
}

/** Tile occupancy map: tile key -> entity id. */
export class Grid {
  constructor() { this.cells = new Map(); }
  get(x, y) { return this.cells.get(key(x, y)); }
  isFree(x, y, w, h) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (this.cells.has(key(x + i, y + j))) return false;
    return true;
  }
  fill(x, y, w, h, id) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.cells.set(key(x + i, y + j), id);
  }
  clear(x, y, w, h) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.cells.delete(key(x + i, y + j));
  }
}

/** Tile in front of an entity's facing side, centred on that side. */
export function frontTile(e) {
  const cx = e.x + Math.floor((e.w - 1) / 2), cy = e.y + Math.floor((e.h - 1) / 2);
  switch (e.dir) {
    case 0: return [e.x + e.w, cy];
    case 1: return [cx, e.y + e.h];
    case 2: return [e.x - 1, cy];
    default: return [cx, e.y - 1];
  }
}
