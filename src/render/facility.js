// Enterable facility (Field Station): floor, walls with a doorway, roof and interior props.
// Parts are tagged roof / wallNear / always for OcclusionDither Mode B. Not instanced (few exist).
import * as THREE from 'three';
import { part, merge, box, cyl } from './geom.js';
import { machineMaterial } from './machineMaterial.js';
import { facilityWalls } from '../player/collision.js';

const WALL_H = 2.9, WALL_T = 0.22;

export class FacilityView {
  constructor({ scene, mats, heightAt }) {
    this.scene = scene; this.mats = mats; this.heightAt = heightAt;
    this.items = new Map();     // id -> { group, parts, volume, lamp }
    this.onAdd = []; this.onRemove = [];
  }

  add(e) {
    const y = this.heightAt(e.x + e.w / 2, e.y + e.h / 2);
    const group = new THREE.Group();
    group.position.set(0, y, 0);
    const parts = [];
    const mk = (geo, tag) => {
      const mesh = new THREE.Mesh(geo, machineMaterial());       // own material: Mode B fades parts separately
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.userData.part = tag;
      group.add(mesh); parts.push({ mesh, tag });
      return mesh;
    };
    const x0 = e.x, z0 = e.y, x1 = e.x + e.w, z1 = e.y + e.h, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    mk(merge([part(box(e.w, 0.16, e.h), '#7a6a55', { x: cx, y: 0.08, z: cz })]), 'always');
    // Walls from the same segments the player collides with (door gap included).
    for (const w of facilityWalls(e)) {
      const len = Math.hypot(w.x1 - w.x0, w.z1 - w.z0);
      const mx = (w.x0 + w.x1) / 2, mz = (w.z0 + w.z1) / 2;
      const horizontal = Math.abs(w.z1 - w.z0) < 1e-6;
      const geo = merge([
        part(box(horizontal ? len : WALL_T, WALL_H, horizontal ? WALL_T : len), '#d8cdb5', { x: mx, y: WALL_H / 2, z: mz }),
        part(box(horizontal ? len : WALL_T + 0.04, 0.25, horizontal ? WALL_T + 0.04 : len), '#7d8f6a', { x: mx, y: 0.12, z: mz }),
      ]);
      // Near = the wall's outward normal faces the camera (camera looks north from +z).
      const near = horizontal && Math.abs(mz - z1) < 0.01;
      mk(geo, near ? 'wallNear' : 'always');
    }
    const shape = new THREE.Shape([new THREE.Vector2(-e.h / 2 - 0.35, 0), new THREE.Vector2(e.h / 2 + 0.35, 0), new THREE.Vector2(0, 1.5)]);
    const prism = new THREE.ExtrudeGeometry(shape, { depth: e.w + 0.5, bevelEnabled: false });
    prism.translate(0, 0, -(e.w + 0.5) / 2);
    const roof = merge([part(prism, '#6d4a3a', { x: cx, y: WALL_H, z: cz, ry: Math.PI / 2 })]);
    mk(roof, 'roof');
    mk(merge([   // interior props: journal desk, survey instrument, shelves
      part(box(1.6, 0.8, 0.8), '#8a6236', { x: cx - 0.8, y: 0.4, z: z0 + 1.0 }),
      part(box(0.5, 0.08, 0.35), '#c4453a', { x: cx - 1.0, y: 0.84, z: z0 + 1.0 }),
      part(cyl(0.08, 0.08, 1.4, 6), '#3a3532', { x: cx + 1.2, y: 0.7, z: cz }),
      part(cyl(0.35, 0.2, 0.4, 8), '#c79a3c', { x: cx + 1.2, y: 1.5, z: cz }),
      part(box(0.4, 1.6, 2.2), '#6b4e2e', { x: x0 + 0.45, y: 0.8, z: cz + 0.4 }),
    ]), 'always');
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), new THREE.MeshBasicMaterial({ color: 0x58e06a }));
    lamp.position.set(cx, WALL_H + 1.5, cz);
    group.add(lamp);
    this.scene.add(group);
    const volume = new THREE.Box3(new THREE.Vector3(x0 - 0.3, y - 1, z0 - 0.3), new THREE.Vector3(x1 + 0.3, y + WALL_H + 2, z1 + 0.3));
    const rec = { entity: e, group, parts, volume, lamp };
    this.items.set(e.id, rec);
    for (const fn of this.onAdd) fn(rec);
  }

  remove(e) {
    const rec = this.items.get(e.id);
    if (!rec) return;
    for (const fn of this.onRemove) fn(rec);
    this.scene.remove(rec.group);
    rec.group.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
    this.items.delete(e.id);
  }

  updateLamp(e, color) {
    const rec = this.items.get(e.id);
    if (rec) rec.lamp.material.color.copy(color);
  }
}
