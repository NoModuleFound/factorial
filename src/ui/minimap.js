// Minimap: terrain/deposit colours baked once per area, buildings and player drawn on top at 2 Hz.
import { $ } from './dom.js';

const SIZE = 160;

export class Minimap {
  constructor(game) {
    this.game = game;
    this.canvas = $('minimap-c');
    this.ctx = this.canvas.getContext('2d');
    this.scale = 1;              // tiles per pixel
    this.bg = null; this.bgCenter = null;
    this.t = 1;
    $('minimap').addEventListener('pointerdown', (e) => { e.stopPropagation(); this.zoom(); });
  }

  zoom() { this.scale = this.scale === 1 ? 2 : this.scale === 2 ? 0.5 : 1; this.bg = null; }

  bake(cx, cy) {
    const g = this.game, gen = g.gen, th = g.data.theme;
    const img = this.ctx.createImageData(SIZE, SIZE);
    const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const grass = hex(th.palette.grassAutumn), snow = hex(th.palette.snow), water = hex(th.palette.water), tree = hex('#4f5a2a');
    const dep = {}; for (const k in th.deposits) dep[k] = hex(th.deposits[k].color);
    for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++) {
      const x = Math.floor(cx + (i - SIZE / 2) * this.scale), y = Math.floor(cy + (j - SIZE / 2) * this.scale);
      let c;
      if (!gen.inBounds(x, y)) c = [10, 12, 16];
      else if (gen.isWater(x, y)) c = water;
      else {
        const d = gen.deposit(x, y);
        if (d) c = dep[d.res];
        else if (g.world.treeAt(x, y)) c = tree;
        else { const s = gen.snowiness(x, y); c = grass.map((v, k) => v + (snow[k] - v) * s); }
      }
      const o = (j * SIZE + i) * 4;
      img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255;
    }
    this.bg = img; this.bgCenter = [cx, cy];
  }

  update(dt) {
    this.t += dt;
    if (this.t < 0.5) return;
    this.t = 0;
    const p = this.game.player;
    const cx = Math.round(p.x / 16) * 16, cy = Math.round(p.y / 16) * 16;
    if (!this.bg || this.bgCenter[0] !== cx || this.bgCenter[1] !== cy) this.bake(cx, cy);
    const c = this.ctx;
    c.putImageData(this.bg, 0, 0);
    const toPx = (x, y) => [(x - cx) / this.scale + SIZE / 2, (y - cy) / this.scale + SIZE / 2];
    for (const e of this.game.world.entities.values()) {
      const [px, py] = toPx(e.x, e.y);
      if (px < -4 || py < -4 || px > SIZE || py > SIZE) continue;
      c.fillStyle = e.type === 'belt' ? '#e0a640' : this.game.data.items[e.kind].color;
      c.fillRect(px, py, Math.max(1, e.w / this.scale), Math.max(1, e.h / this.scale));
    }
    const [px, py] = toPx(p.x, p.y);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, 3, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#000'; c.stroke();
  }
}
