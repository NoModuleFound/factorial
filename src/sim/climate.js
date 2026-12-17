// Time of day, temperature (M1 Frost) and wind (M2). Pure.
import { noise1 } from '../core/rng.js';

const START_HOUR = 9;

export class Climate {
  constructor(cfg, seed) {
    this.cfg = cfg;            // theme.json climate block
    this.seed = seed;
    this.time = 0;             // seconds since start
    this.wind = 0.5;
    this.update(0);
  }

  get daySeconds() { return this.cfg.daySeconds; }
  /** Fractional days since start, offset so the game starts at START_HOUR. */
  get days() { return this.time / this.daySeconds + START_HOUR / 24; }
  get day() { return Math.floor(this.days); }
  get hour() { return (this.days % 1) * 24; }

  /** 0 at night, 1 at noon. */
  get daylight() {
    const h = this.hour;
    return Math.max(0, Math.sin(((h - 6) / 12) * Math.PI));
  }

  noonTemp(day) {
    const pts = this.cfg.noonByDay;
    for (let i = 1; i < pts.length; i++) {
      if (day <= pts[i][0]) {
        const [d0, t0] = pts[i - 1], [d1, t1] = pts[i];
        return t0 + ((t1 - t0) * (day - d0)) / (d1 - d0);
      }
    }
    return pts[pts.length - 1][1];
  }

  /** Ambient air temperature (C) for a biome snowiness 0..1. */
  ambient(snowiness = 0) {
    return this.noonTemp(this.days) - this.cfg.nightDrop * (1 - this.daylight) - this.cfg.snowBiomeDrop * snowiness;
  }

  /** Light snowfall 0..1, heavier as winter sets in. */
  get snowfall() {
    const base = Math.min(1, Math.max(0, (this.days - 4) / 16));
    return base * (0.4 + 0.6 * noise1(this.time / 90, this.seed + 5));
  }

  update(dt) {
    this.time += dt;
    const n = noise1(this.time / 25, this.seed + 1) * 0.7 + noise1(this.time / 6, this.seed + 2) * 0.3;
    this.wind = 0.15 + 0.85 * Math.min(1, Math.max(0, (n - 0.2) / 0.6));
  }
}

/** M1: machine speed factor from temperature. Insulation halves the penalty. */
export function frostFactor(temp, insulated) {
  if (temp >= 0) return 1;
  const pen = Math.min(0.5, -temp / 40);
  return 1 - (insulated ? pen / 2 : pen);
}

/** Heat added at a tile by all active heat sources. */
export function heatAt(x, y, sources) {
  let h = 0;
  for (const s of sources) {
    if (!s.working) continue;
    const r = s.def.heatRadius;
    const d = Math.hypot(x - (s.x + s.w / 2), y - (s.y + s.h / 2));
    if (d < r) h += s.def.heat * (1 - d / r);
  }
  return h;
}
