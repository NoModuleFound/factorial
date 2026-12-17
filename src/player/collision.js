// Player collision against buildings, facility walls, water and tree trunks. Pure (reads the sim).

const DOOR_W = 1.4;
const TRUNK_R = 0.22;

/** Wall segments of a facility footprint; a doorway is left in the wall on the entity's facing side. */
export function facilityWalls(e) {
  const x0 = e.x, z0 = e.y, x1 = e.x + e.w, z1 = e.y + e.h;
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, hd = DOOR_W / 2;
  const walls = [];
  const side = (ax, az, bx, bz, door) => {
    if (!door) { walls.push({ x0: ax, z0: az, x1: bx, z1: bz }); return; }
    if (az === bz) { walls.push({ x0: ax, z0: az, x1: cx - hd, z1: bz }, { x0: cx + hd, z0: az, x1: bx, z1: bz }); }
    else { walls.push({ x0: ax, z0: az, x1: bx, z1: cz - hd }, { x0: ax, z0: cz + hd, x1: bx, z1: bz }); }
  };
  side(x0, z0, x1, z0, e.dir === 3);   // north
  side(x0, z1, x1, z1, e.dir === 1);   // south
  side(x0, z0, x0, z1, e.dir === 2);   // west
  side(x1, z0, x1, z1, e.dir === 0);   // east
  return walls;
}

function pushOutOfBox(p, r, bx0, bz0, bx1, bz1) {
  const nx = Math.max(bx0, Math.min(p.x, bx1)), nz = Math.max(bz0, Math.min(p.z, bz1));
  const dx = p.x - nx, dz = p.z - nz, d2 = dx * dx + dz * dz;
  if (d2 >= r * r) return;
  if (d2 < 1e-9) {     // centre inside: push along the shallowest axis
    const l = p.x - bx0, rr = bx1 - p.x, t = p.z - bz0, b = bz1 - p.z, m = Math.min(l, rr, t, b);
    if (m === l) p.x = bx0 - r; else if (m === rr) p.x = bx1 + r; else if (m === t) p.z = bz0 - r; else p.z = bz1 + r;
    return;
  }
  const d = Math.sqrt(d2), k = (r - d) / d;
  p.x += dx * k; p.z += dz * k;
}

/** Resolve a circle (p = {x, z}) against the world in place. */
export function resolve(world, p, r) {
  const tx0 = Math.floor(p.x - 1.5), tz0 = Math.floor(p.z - 1.5);
  const seen = new Set();
  for (let tz = tz0; tz <= tz0 + 3; tz++) for (let tx = tx0; tx <= tx0 + 3; tx++) {
    const e = world.entityAt(tx, tz);
    if (e) {
      if (e.type === 'belt') continue;
      if (e.def.facility) {
        if (seen.has(e.id)) continue;
        seen.add(e.id);
        const T = 0.11;
        for (const w of facilityWalls(e)) pushOutOfBox(p, r, Math.min(w.x0, w.x1) - T, Math.min(w.z0, w.z1) - T, Math.max(w.x0, w.x1) + T, Math.max(w.z0, w.z1) + T);
        continue;
      }
      pushOutOfBox(p, r, tx + 0.05, tz + 0.05, tx + 0.95, tz + 0.95);
      continue;
    }
    if (world.gen.isWater(tx, tz) || !world.gen.inBounds(tx, tz)) { pushOutOfBox(p, r, tx, tz, tx + 1, tz + 1); continue; }
    const t = world.treeAt(tx, tz);
    if (t) {
      const cx = tx + 0.5 + t.ox, cz = tz + 0.5 + t.oy;
      const dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz), min = r + TRUNK_R * t.scale;
      if (d < min && d > 1e-6) { p.x = cx + (dx / d) * min; p.z = cz + (dz / d) * min; }
    }
  }
}
