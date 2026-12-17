// Arms (inserter-like): pick from the tile behind, drop on the tile in front. Pure.
import { DX, DY } from './grid.js';
import { accepts, insert, peek, take } from './ports.js';

/** Arm state: phase 0..1 (0 = at source, 0.5 = at target), hand item. */
export function updateArms(world, dt) {
  for (const a of world.arms) {
    const eff = (a.powerFactor ?? 1) * (a.frost ?? 1);
    const src = world.entityAt(a.x - DX[a.dir], a.y - DY[a.dir]);
    const dst = world.entityAt(a.x + DX[a.dir], a.y + DY[a.dir]);
    const halfCycle = a.def.cycle / 2;
    a.wants = false;
    if (!a.hand) {
      if (a.phase > 0) {                       // returning to source
        a.wants = true;
        a.phase = Math.max(0, a.phase - (dt * eff) / halfCycle * 0.5);
        continue;
      }
      if (!src || !dst || src === a || dst === a) continue;
      const pred = (it) => accepts(world, dst, it);
      if (!peek(world, src, pred)) continue;
      a.hand = take(world, src, pred);
      a.wants = !!a.hand;
    } else if (a.phase < 0.5) {               // swinging to target
      a.wants = true;
      a.phase = Math.min(0.5, a.phase + (dt * eff) / halfCycle * 0.5);
    } else if (dst && insert(world, dst, a.hand, 0.5)) {
      a.hand = null;
      a.phase = 0.5;
      a.moved = (a.moved || 0) + 1;
    }
  }
}
