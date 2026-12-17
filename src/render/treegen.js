// Procedural tree generator: gnarled recursive branches (tapered tubes with bark UVs) and alpha-tested
// leaf / needle cards. Each species is built once per variant and drawn with InstancedMesh.
// The approach (recursive branches spread around their parent, leaves on the outer twigs) follows the
// MIT-licensed ez-tree generator by D. Greenheck; the code, parameters and textures here are our own.
// Leaf normals point away from the crown centre so a canopy shades like a volume, not like flat cards.
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';

const V = THREE.Vector3, UP = new V(0, 1, 0);

class GeoBuilder {
  constructor() { this.pos = []; this.nrm = []; this.uv = []; this.col = []; this.idx = []; }
  get count() { return this.pos.length / 3; }
  vert(p, n, u, v, c) { this.pos.push(p.x, p.y, p.z); this.nrm.push(n.x, n.y, n.z); this.uv.push(u, v); this.col.push(c[0], c[1], c[2]); }

  /** Tapered tube through `pts`; rings are kept from twisting by carrying the side vector along. */
  tube(pts, radii, radial, shade) {
    const base = this.count;
    let side = null, v = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const dir = (i < pts.length - 1 ? pts[i + 1].clone().sub(p) : p.clone().sub(pts[i - 1])).normalize();
      side = (side || (Math.abs(dir.y) < 0.9 ? new V(0, 1, 0) : new V(1, 0, 0))).clone().projectOnPlane(dir).normalize();
      const other = new V().crossVectors(dir, side);
      if (i > 0) v += pts[i].distanceTo(pts[i - 1]) / (radii[0] * 2 * Math.PI) * 0.25;
      const c = shade(p);
      for (let k = 0; k <= radial; k++) {
        const a = (k / radial) * Math.PI * 2;
        const n = side.clone().multiplyScalar(Math.cos(a)).addScaledVector(other, Math.sin(a));
        this.vert(p.clone().addScaledVector(n, radii[i]), n, k / radial, v, c);
      }
    }
    for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < radial; k++) {
      const a = base + i * (radial + 1) + k, b = a + radial + 1;
      this.idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }

  /** Quad o, o+U, o+U+W, o+W with uv (0,0)..(1,1); normals and colours come from callbacks. */
  card(o, U, W, normal, color) {
    const b = this.count;
    const corners = [[o, 0, 0], [o.clone().add(U), 1, 0], [o.clone().add(U).add(W), 1, 1], [o.clone().add(W), 0, 1]];
    for (const [p, u, v] of corners) this.vert(p, normal(p), u, v, color(p));
    this.idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

const rndVec = (rand) => new V(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(2);

/** A direction at `angle` from `dir`, turned `spin` radians around it. */
function spread(dir, angle, spin) {
  const side = (Math.abs(dir.y) < 0.95 ? UP : new V(1, 0, 0)).clone().projectOnPlane(dir).normalize();
  side.applyAxisAngle(dir, spin);
  return dir.clone().multiplyScalar(Math.cos(angle)).addScaledVector(side, Math.sin(angle)).normalize();
}

/** Point at fraction t along a polyline. */
function along(pts, t) {
  const f = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f));
  return pts[i].clone().lerp(pts[i + 1], f - i);
}

// Broadleaf levels: trunk, limbs, twigs. len/rad in metres at tree scale 1.
const BROAD = [
  { len: 2.5, rad: 0.2, sec: 6, radial: 7, gn: 0.1, children: 6, angle: 0.8, start: 0.5 },
  { len: 1.75, rad: 0.085, sec: 4, radial: 5, gn: 0.22, children: 4, angle: 0.85, start: 0.3 },
  { len: 0.95, rad: 0.035, sec: 3, radial: 3, gn: 0.3 },
];

/** Autumn broadleaf: { wood, leaves, canopyY, canopyR, height }. `low`: fewer limbs, twigs and cards. */
export function broadleafTree(seed, low = false) {
  const rand = mulberry32(seed);
  const wood = new GeoBuilder(), leaves = new GeoBuilder(), tips = [];
  const branch = (origin, dir, level, scale) => {
    const L = BROAD[level], seg = (L.len * scale) / L.sec, r0 = L.rad * (0.6 + 0.4 * scale);
    const pts = [origin.clone()], radii = [r0];
    const d = dir.clone(), p = origin.clone();
    for (let s = 1; s <= L.sec; s++) {
      d.addScaledVector(rndVec(rand), L.gn).addScaledVector(UP, level === 0 ? 0.08 : 0.05).normalize();
      p.addScaledVector(d, seg);
      pts.push(p.clone()); radii.push(r0 * (1 - (s / L.sec) * 0.78));
    }
    wood.tube(pts, radii, L.radial, (q) => barkShade(q, level));
    if (level === BROAD.length - 1) { for (let s = 1; s < pts.length; s++) tips.push(pts[s]); return; }
    const spin0 = rand() * Math.PI * 2;
    const kids = low ? L.children - (level === 0 ? 1 : 2) : L.children;
    for (let c = 0; c < kids; c++) {
      const t = L.start + (1 - L.start) * (c + rand() * 0.6) / kids;
      const cd = spread(d.clone().lerp(dir, 0.5).normalize(), L.angle * (0.8 + rand() * 0.4), spin0 + c * 2.4);
      branch(along(pts, t), cd, level + 1, (1 - t * 0.45) * (0.85 + rand() * 0.3));
    }
    if (level === 1) tips.push(p.clone());
  };
  branch(new V(0, 0, 0), UP.clone(), 0, 1);
  // Crown: centre and size from the twig tips; extra cards fill the inside so it does not look hollow.
  const c = tips.reduce((a, p) => a.add(p), new V()).multiplyScalar(1 / tips.length);
  let R = 0, top = 0;
  for (const p of tips) { R = Math.max(R, Math.hypot(p.x - c.x, p.z - c.z)); top = Math.max(top, p.y); }
  const spots = tips.map((p) => p.clone().addScaledVector(rndVec(rand), 0.25));
  for (let i = 0; i < (low ? 8 : 14); i++) spots.push(c.clone().add(rndVec(rand).multiply(new V(R * 0.55, (top - c.y) * 0.5, R * 0.55))));
  const normal = (q) => q.clone().sub(c).multiply(new V(1, 1.4, 1)).normalize().lerp(UP, 0.3).normalize();
  for (const s of spots) {
    const out = s.clone().sub(c).normalize();
    const face = out.addScaledVector(rndVec(rand), 0.8).addScaledVector(UP, 0.7).normalize();
    const right = new V().crossVectors(face, rndVec(rand)).normalize();
    const upv = new V().crossVectors(right, face);
    const size = (0.95 + rand() * 0.45) * (low ? 1.25 : 1);
    const tint = [1, 0.92 + rand() * 0.1, 0.85 + rand() * 0.15];
    const o = s.clone().addScaledVector(right, -size / 2).addScaledVector(upv, -size / 2);
    const t = Math.floor(rand() * 4), tile = [(t % 2) * 0.5, Math.floor(t / 2) * 0.5];   // 2x2 leaf-cluster atlas
    leaves.card(o, right.multiplyScalar(size), upv.multiplyScalar(size), normal, (q) => {
      const k = 0.72 + 0.28 * Math.min(1, q.distanceTo(c) / (R + 0.3)) * (0.75 + 0.25 * Math.min(1, (q.y - c.y + 1.5) / 2.5));
      return [k * tint[0], k * tint[1], k * tint[2]];
    }, [tile[0], tile[1], tile[0] + 0.5, tile[1] + 0.5]);
  }
  return { wood: wood.build(), leaves: leaves.build(), canopyY: c.y, canopyR: R * 0.9 + 0.4, height: top + 0.5 };
}

/** Pine: straight trunk with whorls of drooping needle fronds, narrowing to a leader. `low`: fewer whorls. */
export function pineTree(seed, low = false) {
  const rand = mulberry32(seed);
  const wood = new GeoBuilder(), needles = new GeoBuilder();
  const H = 5.3 + rand() * 0.8, pts = [], radii = [];
  const lean = rndVec(rand).setY(0).multiplyScalar(0.03);
  for (let s = 0; s <= 6; s++) {
    const t = s / 6;
    pts.push(new V(lean.x * t * H, t * H, lean.z * t * H));
    radii.push(0.2 * (1 - t * 0.9));
  }
  // Only the lower 60% of the stem is drawn: above that it is hidden in needles on a real fir, and from
  // the high camera a full-length trunk shows through the fronds as a pole.
  const shown = Math.ceil(pts.length * 0.6);
  wood.tube(pts.slice(0, shown), radii.slice(0, shown).map((r, i) => (i === shown - 1 ? r * 0.3 : r)), 6, (q) => barkShade(q, 0));
  const tiers = low ? 9 : 13;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1), y = 0.7 + t * (H - 1.05);
    const L = 0.35 + 1.85 * Math.pow(1 - t, 1.0) * (0.9 + rand() * 0.2);
    const n = t > 0.8 ? 5 : 6 + Math.floor(rand() * 2), phase = rand() * Math.PI * 2;
    const axis = along(pts, y / H);
    for (let b = 0; b < n; b++) {
      const a = phase + (b / n) * Math.PI * 2 + (rand() - 0.5) * 0.4;
      const d = new V(Math.cos(a), -(0.22 + 0.25 * (1 - t)) + (rand() - 0.5) * 0.1, Math.sin(a)).normalize();
      const side = new V().crossVectors(UP, d).normalize();
      const roll = (rand() - 0.5) * 0.4;
      side.applyAxisAngle(d, roll);
      const W = L * 0.69 * 1.25;                            // frond image aspect (352 / 512), widened to close gaps
      const normal = (q) => new V(q.x - axis.x, 0, q.z - axis.z).normalize().multiplyScalar(0.7).add(new V(0, 0.75, 0)).normalize();
      const color = (q) => { const k = 0.7 + 0.3 * Math.min(1, Math.hypot(q.x - axis.x, q.z - axis.z) / (L + 0.1)); return [k, k, k]; };
      const o = axis.clone().addScaledVector(d, 0.05).addScaledVector(side, -W / 2);
      needles.card(o, d.clone().multiplyScalar(L), side.clone().multiplyScalar(W), normal, color);
      if (low) continue;
      const vert = new V().crossVectors(d, side).normalize();     // a narrower crossed card for volume from the side
      const o2 = axis.clone().addScaledVector(d, 0.1).addScaledVector(vert, -W * 0.25);
      needles.card(o2, d.clone().multiplyScalar(L * 0.85), vert.multiplyScalar(W * 0.5), normal, color);
    }
  }
  const tip = pts[pts.length - 1];
  for (let k = 0; k < 2; k++) {        // leader: two crossed upright cards
    const side = new V(Math.cos(k * Math.PI / 2), 0, Math.sin(k * Math.PI / 2)).multiplyScalar(0.45);
    const o = tip.clone().add(new V(0, -0.5, 0)).addScaledVector(side, -0.5);
    needles.card(o, new V(0, 1.1, 0), side, () => UP, () => [0.9, 0.9, 0.9]);
  }
  return { wood: wood.build(), leaves: needles.build(), canopyY: H * 0.48, canopyR: 1.55, height: H + 0.6 };
}

/** Bark brightness: darker at the root and on thin branches deep in the crown. */
function barkShade(p, level) {
  const k = Math.min(1, 0.55 + p.y * 0.12) * (level === 0 ? 1 : 0.9);
  return [k, k, k];
}
