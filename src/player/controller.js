// Moves the player from input axes (screen space, camera looks north) with collision.
import { resolve } from './collision.js';

export class PlayerController {
  constructor(player, world, cfg) {
    this.player = player; this.world = world; this.cfg = cfg;
    this.p = { x: player.x, z: player.y };
  }

  update(dt, input) {
    const a = input.moveAxes();
    const pl = this.player;
    const speed = input.sprint ? this.cfg.sprint : this.cfg.walk;
    const mag = Math.hypot(a.x, a.y);
    this.p.x = pl.x; this.p.z = pl.y;
    if (mag > 0.05) {
      this.p.x += a.x * speed * dt;
      this.p.z += a.y * speed * dt;
      pl.facing = Math.atan2(a.x, a.y);
    }
    resolve(this.world, this.p, this.cfg.radius);
    resolve(this.world, this.p, this.cfg.radius);
    const moved = Math.hypot(this.p.x - pl.x, this.p.z - pl.y);
    pl.speed = moved / Math.max(dt, 1e-6);
    pl.x = this.p.x; pl.y = this.p.z;
  }
}
