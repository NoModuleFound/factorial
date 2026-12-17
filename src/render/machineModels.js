// Detailed models for the machines that have no scanned counterpart: kiln, wind pump, flywheel, arm and
// beacon mast. Built from primitives tagged with surface classes (geom.part), so the machine material
// gives them scanned brick, iron, paint and stone. Local space: footprint centred, ground at y = 0, +x is
// the facing direction. Animated parts keep the pivots BuildingView expects.
import * as THREE from 'three';
import { part, box, cyl } from './geom.js';

const STONE = '#8f8a80', DARK = '#3a3532', IRON = '#55585c', BRICK = '#9a5a3c', WOOD = '#8a6236';
const PAINT_GREY = '#b9b4a6', PAINT_RED = '#a8402f', PAINT_YELLOW = '#d9a032', PAINT_TEAL = '#4c6a7a';
const GLOW = '#ff9a3a';
const UP = new THREE.Vector3(0, 1, 0);

/** Cylinder strut from a to b ([x, y, z]). */
function strut(a, b, r, color, seg = 5) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()));
  const mid = A.add(B).multiplyScalar(0.5);
  return part(g, color, { x: mid.x, y: mid.y, z: mid.z });
}

/** Square lattice tower: legs from half-width w0 at y0 to w1 at y1, rings and X braces per section. */
function lattice(w0, w1, y0, y1, sections, legR, braceR, color) {
  const out = [], corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const at = (t, [sx, sz]) => { const w = w0 + (w1 - w0) * t; return [sx * w, y0 + (y1 - y0) * t, sz * w]; };
  for (const c of corners) out.push(strut(at(0, c), at(1, c), legR, color, 6));
  for (let s = 0; s < sections; s++) {
    const t0 = s / sections, t1 = (s + 1) / sections;
    for (let i = 0; i < 4; i++) {
      const c0 = corners[i], c1 = corners[(i + 1) % 4];
      out.push(strut(at(t1, c0), at(t1, c1), braceR, color, 4));
      out.push(strut(at(t0, c0), at(t1, c1), braceR * 0.8, color, 4), strut(at(t0, c1), at(t1, c0), braceR * 0.8, color, 4));
    }
  }
  return out;
}

export function buildMachineModels(merge) {
  const M = {};

  // Bottle kiln: brick lathe on a stone plinth, iron hoops, glowing fire door, firewood stack.
  const profile = [[0.9, 0], [0.93, 0.35], [0.9, 1.1], [0.74, 1.75], [0.42, 2.25], [0.3, 2.65], [0.36, 2.8], [0.3, 2.8]]
    .map(([r, y]) => new THREE.Vector2(r, y));
  M.kiln = merge([
    part(box(1.95, 0.22, 1.95), STONE, { y: 0.11 }),
    part(new THREE.LatheGeometry(profile, 14), BRICK, { y: 0.2 }),
    ...[[0.93, 0.62], [0.9, 1.3], [0.68, 1.9]].map(([r, y]) => part(new THREE.TorusGeometry(r + 0.02, 0.035, 4, 16), IRON, { y, rx: Math.PI / 2 })),
    part(box(0.18, 0.62, 0.62), DARK, { x: 0.86, y: 0.58 }),
    part(box(0.06, 0.46, 0.46), GLOW, { x: 0.96, y: 0.55 }),
    part(box(0.12, 0.1, 0.8), IRON, { x: 0.92, y: 0.92 }),
    ...[0, 1, 2].flatMap((i) => [0, 1].map((j) => part(cyl(0.09, 0.09, 0.8, 6), WOOD, { x: -0.55 + j * 0.2, y: 0.32 + i * 0.17, z: -0.75 + (i % 2) * 0.05, rx: Math.PI / 2 }))),
  ]);

  // Farm wind pump: tapered lattice tower, gearbox head with tail vane, pump rod.
  M.windmill = merge([
    ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => part(box(0.34, 0.22, 0.34), STONE, { x: sx * 0.8, y: 0.11, z: sz * 0.8 })),
    ...lattice(0.8, 0.2, 0.2, 5.3, 4, 0.045, 0.022, PAINT_GREY),
    part(box(0.6, 0.08, 0.6), IRON, { y: 5.32 }),
    part(box(0.75, 0.32, 0.34), DARK, { x: 0.12, y: 5.6 }),
    part(cyl(0.05, 0.05, 1.7, 6), IRON, { x: -0.9, y: 5.62, rz: Math.PI / 2 }),
    part(box(0.05, 0.9, 1.1), PAINT_RED, { x: -1.75, y: 5.75 }),
    part(cyl(0.03, 0.03, 5.3, 5), IRON, { y: 2.8 }),
  ]);
  // Rotor: hub on the x axis, 16 pitched blades between two rims (spins about local x).
  const blades = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const blade = new THREE.BoxGeometry(0.03, 1.05, 0.2);
    blade.translate(0, 0.9, 0);
    blade.rotateY(0.35);                                   // pitch
    blade.rotateX(a);
    blades.push(part(blade, PAINT_GREY));
  }
  M.windRotor = merge([
    ...blades,
    part(new THREE.TorusGeometry(0.75, 0.025, 4, 24), IRON, { ry: Math.PI / 2 }),
    part(new THREE.TorusGeometry(1.38, 0.025, 4, 32), IRON, { ry: Math.PI / 2 }),
    part(cyl(0.16, 0.2, 0.32, 10), DARK, { rz: Math.PI / 2 }),
  ]);

  // Flywheel: two cast pedestals with bearings on a plinth; the wheel spins about local z.
  M.flywheel = merge([
    part(box(1.9, 0.22, 0.6), STONE, { y: 0.11, z: -0.62 }), part(box(1.9, 0.22, 0.6), STONE, { y: 0.11, z: 0.62 }),   // slot for the wheel
    ...[-0.45, 0.45].flatMap((z) => [
      strut([-0.5, 0.22, z], [0, 0.92, z], 0.07, DARK, 6), strut([0.5, 0.22, z], [0, 0.92, z], 0.07, DARK, 6),
      part(box(0.34, 0.24, 0.22), IRON, { y: 0.95, z }),
    ]),
    part(box(0.7, 0.4, 0.5), PAINT_TEAL, { x: 0.6, y: 0.42, z: 0.55 }),
  ]);
  M.flyWheel = merge([
    part(new THREE.TorusGeometry(0.72, 0.1, 6, 28), PAINT_TEAL),
    ...[0, 1, 2, 3, 4, 5].map((i) => part(box(0.08, 0.64, 0.08), IRON, { rz: (i / 6) * Math.PI * 2, x: Math.sin(-(i / 6) * Math.PI * 2) * 0.32, y: Math.cos((i / 6) * Math.PI * 2) * 0.32 })),
    part(cyl(0.16, 0.16, 0.26, 10), DARK, { rx: Math.PI / 2 }),
    part(cyl(0.06, 0.06, 1.2, 8), IRON, { rx: Math.PI / 2 }),
  ]);

  // Arm: turntable base; the arm (pivot at the origin, reaching +x) has a shoulder, two links and a claw
  // whose tip is where the held item is drawn (0.9 m out, ~0.55 m up).
  M.armBase = merge([
    part(box(0.7, 0.08, 0.7), STONE, { y: 0.04 }),
    part(cyl(0.3, 0.34, 0.18, 12), DARK, { y: 0.17 }),
    part(cyl(0.22, 0.24, 0.1, 12), PAINT_YELLOW, { y: 0.31 }),
  ]);
  M.armArm = merge([
    part(box(0.26, 0.24, 0.22), PAINT_YELLOW, { y: 0.48 }),
    strut([0.0, 0.55, 0], [0.38, 0.92, 0], 0.055, PAINT_YELLOW, 6),
    part(cyl(0.07, 0.07, 0.2, 8), DARK, { x: 0.38, y: 0.92, rx: Math.PI / 2 }),
    strut([0.38, 0.92, 0], [0.88, 0.7, 0], 0.045, PAINT_YELLOW, 6),
    part(cyl(0.06, 0.06, 0.12, 8), DARK, { x: 0.88, y: 0.7 }),
    part(box(0.04, 0.16, 0.03), IRON, { x: 0.86, y: 0.6, z: 0.06 }), part(box(0.04, 0.16, 0.03), IRON, { x: 0.86, y: 0.6, z: -0.06 }),
  ]);

  // Beacon mast: concrete pad, tapered lattice in red/white bands, work platform and antenna whip.
  const bands = [];
  for (let s = 0; s < 5; s++) {
    const t0 = s / 5, t1 = (s + 1) / 5, w = (t) => 1.0 + (0.28 - 1.0) * t;
    bands.push(...lattice(w(t0), w(t1), 0.3 + t0 * 7.8, 0.3 + t1 * 7.8, 1, 0.05, 0.022, s % 2 ? '#e6e0d2' : PAINT_RED));
  }
  M.beacon = merge([
    part(box(2.9, 0.3, 2.9), STONE, { y: 0.15 }),
    ...bands,
    part(box(0.95, 0.07, 0.95), IRON, { y: 8.12 }),
    ...[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([sx, sz]) => part(box(sx ? 0.03 : 0.95, 0.3, sz ? 0.03 : 0.95), IRON, { x: sx * 0.46, y: 8.3, z: sz * 0.46 })),
    part(cyl(0.025, 0.04, 1.8, 5), IRON, { y: 9.0 }),
  ]);
  return M;
}

/** Status lamp heights for these models. */
export const MACHINE_LAMP_Y = { kiln: 3.1, windmill: 6.2, flywheel: 2.1, arm: 1.15, beacon: 9.95 };
