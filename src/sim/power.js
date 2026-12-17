// Power networks (M2 wind included). Posts link within reach; machines join via post supply areas.
// Each network computes satisfaction = supply / demand in [0, 1]; flywheels buffer. Pure.

export class PowerSystem {
  constructor(world) {
    this.world = world;
    this.networks = [];
    this.dirty = true;
  }

  rebuild() {
    const w = this.world;
    const posts = w.posts;
    const parent = posts.map((_, i) => i);
    const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
    for (let i = 0; i < posts.length; i++) {
      for (let j = i + 1; j < posts.length; j++) {
        const a = posts[i], b = posts[j];
        const reach = Math.min(a.def.reach, b.def.reach);
        if (Math.hypot(a.x - b.x, a.y - b.y) <= reach) parent[find(i)] = find(j);
      }
    }
    const byRoot = new Map();
    posts.forEach((p, i) => {
      const r = find(i);
      if (!byRoot.has(r)) byRoot.set(r, { posts: [], members: new Set() });
      byRoot.get(r).posts.push(p);
    });
    const nets = [...byRoot.values()];
    for (const e of w.entities.values()) e.net = null;
    for (const net of nets) {
      for (const p of net.posts) {
        p.net = net;
        const s = p.def.supply;
        for (let y = p.y - s; y <= p.y + s; y++) for (let x = p.x - s; x <= p.x + s; x++) {
          const e = w.entityAt(x, y);
          if (e && e !== p && isElectric(e) && !e.net) { e.net = net; net.members.add(e); }
        }
      }
      net.members = [...net.members];
      net.satisfaction = 1; net.demand = 0; net.supply = 0; net.stored = 0; net.capacity = 0;
    }
    this.networks = nets;
    this.dirty = false;
  }

  update(dt) {
    if (this.dirty) this.rebuild();
    const w = this.world;
    const wind = w.climate.wind;
    for (const e of w.machines) if (e.def.power > 0 && !e.net) e.powerFactor = 0;
    for (const e of w.arms) if (!e.net) e.powerFactor = 0;
    for (const net of this.networks) {
      let demand = 0, engineCap = 0, windOut = 0, flyCap = 0, flyStored = 0, flyMax = 0;
      for (const e of net.members) {
        const t = e.type;
        if (t === 'burner_gen') {
          if (e.energy <= 0 && e.fuelCount > 0) { e.fuelCount--; e.energy += w.data.items[e.fuelItem || 'peat'].fuel; }
          if (e.energy > 0) engineCap += e.def.output;
        } else if (t === 'wind_gen') {
          e.output = e.def.output * wind * (1 + (e.highGround ? 0.25 : 0));
          windOut += e.output;
        } else if (t === 'storage_power') {
          flyCap += e.def.rate; flyStored += e.stored; flyMax += e.def.capacity;
        } else if (e.def.power > 0 && e.wants) {
          demand += e.def.power;
        }
      }
      const discharge = Math.min(flyCap, flyStored / dt);
      const supplyCap = engineCap + windOut;
      let ratio = 1, fromFly = 0, engineUsed = 0;
      if (demand <= windOut) {
        chargeFlywheels(net, Math.min(windOut - demand, flyCap) * dt);
      } else if (demand <= supplyCap) {
        engineUsed = demand - windOut;
        const charged = chargeFlywheels(net, Math.min(engineCap - engineUsed, flyCap) * dt);
        engineUsed += charged / dt;
      } else {
        engineUsed = engineCap;
        fromFly = Math.min(discharge, demand - supplyCap);
        drainFlywheels(net, fromFly * dt);
        ratio = (supplyCap + fromFly) / demand;
      }
      burnEngines(net, engineUsed * dt, engineCap);
      net.demand = demand; net.supply = Math.min(demand, supplyCap + fromFly);
      net.capacity = supplyCap + discharge; net.satisfaction = demand > 0 ? ratio : 1;
      net.stored = flyStored; net.storedMax = flyMax;
      for (const e of net.members) e.powerFactor = net.satisfaction;
    }
  }

  /** Aggregate stats for the HUD (largest network by members). */
  summary() {
    let best = null;
    for (const n of this.networks) if (!best || n.members.length > best.members.length) best = n;
    return best || { demand: 0, supply: 0, capacity: 0, satisfaction: 1, stored: 0, storedMax: 0 };
  }
}

export function isElectric(e) {
  return e.def.power > 0 || e.type === 'burner_gen' || e.type === 'wind_gen' || e.type === 'storage_power';
}

function chargeFlywheels(net, kj) {
  const start = kj;
  for (const e of net.members) {
    if (e.type !== 'storage_power' || kj <= 0) continue;
    const k = Math.min(kj, e.def.capacity - e.stored);
    e.stored += k; kj -= k;
  }
  return start - kj;
}

function drainFlywheels(net, kj) {
  for (const e of net.members) {
    if (e.type !== 'storage_power' || kj <= 0) continue;
    const k = Math.min(kj, e.stored);
    e.stored -= k; kj -= k;
  }
}

function burnEngines(net, kj, cap) {
  if (cap <= 0) return;
  for (const e of net.members) {
    if (e.type !== 'burner_gen' || e.energy <= 0) continue;
    const share = (kj * e.def.output) / cap;
    e.energy -= share;
    e.working = share > 0;
  }
}
