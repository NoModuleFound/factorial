// Low-poly building models, built from coloured primitives. Local space: footprint centred on the
// origin, size[0] along +x (the facing direction for dir 0), size[1] along +z, ground at y = 0.
import { part, merge, box, cyl, cone } from './geom.js';
import * as THREE from 'three';
import { buildMachineModels, MACHINE_LAMP_Y } from './machineModels.js';

const STONE = '#8f8a80', DARK = '#3a3532', WOOD = '#8a6236', METAL = '#6e7378', BRASS = '#c79a3c', BRICK = '#9a5a3c';

export function buildModels() {
  const M = {};
  M.runnerFrame = merge([
    part(box(1, 0.1, 0.12), DARK, { y: 0.12, z: -0.44 }), part(box(1, 0.1, 0.12), DARK, { y: 0.12, z: 0.44 }),
    part(box(0.12, 0.1, 0.9), METAL, { x: 0, y: 0.03 }),
  ]);
  M.runnerTop = (() => {   // top surface with uvs: u along +x (travel), v across
    const g = new THREE.PlaneGeometry(1, 0.78);
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0.14, 0);
    return g;
  })();
  for (const turn of [1, 3]) {   // curved runners: turn 1 = entering from the left side, 3 = from the right
    M['runnerCurveTop' + turn] = curveGeo(turn, 0.11, 0.89, 0.14);
    M['runnerCurveFrame' + turn] = merge([
      part(curveGeo(turn, 0.0, 0.12, 0.17), DARK), part(curveGeo(turn, 0.88, 1.0, 0.17), DARK),
      part(curveGeo(turn, 0.1, 0.9, 0.08), METAL),
    ]);
  }
  M.drill = merge([
    part(box(1.9, 0.5, 1.9), '#c7782e', { y: 0.25 }),
    part(box(1.3, 0.35, 1.3), DARK, { y: 0.67 }),
    part(cyl(0.12, 0.12, 2.2, 6), METAL, { x: -0.55, y: 1.6, z: -0.55 }),
    part(cyl(0.12, 0.12, 2.2, 6), METAL, { x: 0.55, y: 1.6, z: -0.55 }),
    part(cyl(0.12, 0.12, 2.2, 6), METAL, { x: -0.55, y: 1.6, z: 0.55 }),
    part(cyl(0.12, 0.12, 2.2, 6), METAL, { x: 0.55, y: 1.6, z: 0.55 }),
    part(box(1.4, 0.2, 1.4), '#c7782e', { y: 2.7 }),
    part(box(0.6, 0.25, 0.5), METAL, { x: 1.05, y: 0.45 }),
  ]);
  M.drillBit = merge([part(cyl(0.22, 0.05, 1.6, 6), '#d9d2c0', { y: 1.4 })]);
  M.bench = merge([
    part(box(2.8, 0.3, 2.8), '#5f7f8f', { y: 0.15 }),
    part(box(2.4, 0.12, 2.0), WOOD, { y: 1.0 }),
    part(box(0.15, 0.85, 0.15), DARK, { x: -1.1, y: 0.55, z: -0.9 }), part(box(0.15, 0.85, 0.15), DARK, { x: 1.1, y: 0.55, z: -0.9 }),
    part(box(0.15, 0.85, 0.15), DARK, { x: -1.1, y: 0.55, z: 0.9 }), part(box(0.15, 0.85, 0.15), DARK, { x: 1.1, y: 0.55, z: 0.9 }),
    part(box(0.2, 1.6, 2.4), '#5f7f8f', { x: -1.25, y: 1.3 }),
    part(cyl(0.45, 0.45, 0.15, 10), BRASS, { x: -1.05, y: 1.8, rz: Math.PI / 2 }),
  ]);
  M.crate = merge([part(box(0.82, 0.7, 0.82), WOOD, { y: 0.35 }), part(box(0.86, 0.08, 0.86), DARK, { y: 0.66 })]);
  M.post = merge([
    part(cyl(0.07, 0.1, 3.2, 6), '#6b4e2e', { y: 1.6 }),
    part(box(0.9, 0.08, 0.08), '#6b4e2e', { y: 3.0 }),
    part(box(0.1, 0.1, 0.1), BRASS, { x: 0.4, y: 3.08 }), part(box(0.1, 0.1, 0.1), BRASS, { x: -0.4, y: 3.08 }),
  ]);
  M.peat_engine = merge([
    part(box(1.9, 0.35, 2.9), STONE, { y: 0.17 }),
    part(cyl(0.6, 0.6, 2.2, 10), '#5a5048', { y: 0.95, z: 0.2, rx: Math.PI / 2 }),
    part(cyl(0.18, 0.22, 2.0, 6), DARK, { x: 0.3, y: 2.0, z: -1.0 }),
    part(cyl(0.55, 0.55, 0.2, 12), BRASS, { x: -0.75, y: 1.1, z: -0.8, rz: Math.PI / 2 }),
  ]);
  M.brazier = merge([
    part(cyl(0.38, 0.3, 0.35, 8), STONE, { y: 0.17 }),
    part(cyl(0.42, 0.42, 0.08, 8), DARK, { y: 0.38 }),
  ]);
  M.flame = merge([part(cone(0.22, 0.6, 6), '#ff8a2a', { y: 0.7 }), part(cone(0.12, 0.4, 5), '#ffd35a', { y: 0.68 })]);
  M.lamp = merge([part(box(0.16, 0.16, 0.16), '#ffffff', {})]);
  Object.assign(M, buildMachineModels(merge));
  return M;
}

/** Which models make up each building kind: static parts + animated parts. */
export const KIND_PARTS = {
  arm: ['armBase'], drill: ['drill'], kiln: ['kiln'],
  bench: ['bench'], crate: ['crate'], post: ['post'], peat_engine: ['peat_engine'], windmill: ['windmill'],
  flywheel: ['flywheel'], brazier: ['brazier'], beacon: ['beacon'],
};

/** Height of the status lamp above the ground per kind. */
export const LAMP_Y = { drill: 3.0, bench: 2.2, station: 4.6, peat_engine: 3.2, ...MACHINE_LAMP_Y };

/**
 * Quarter-annulus in a tile (travel exits along +x). The arc centre is the tile corner shared by the
 * entry and exit edges; u runs along travel (0..1 like a straight runner), v across.
 */
function curveGeo(turn, r0, r1, y, seg = 8) {
  const sgn = turn === 1 ? 1 : -1, cz = 0.5 * sgn;
  const pos = [], uv = [], nrm = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, a = Math.PI + sgn * t * Math.PI / 2;
    for (const [j, r] of [[0, r0], [1, r1]]) {
      pos.push(0.5 + r * Math.cos(a), y, cz + r * Math.sin(a));
      uv.push(t, j); nrm.push(0, 1, 0);
    }
  }
  for (let i = 0; i < seg; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    if (sgn > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
