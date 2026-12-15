// High-angle third-person camera: fixed pitch and yaw, follows the player, zoom and pan.
import * as THREE from 'three';

export class CameraRig {
  constructor(cfg) {
    this.cfg = cfg;
    this.camera = new THREE.PerspectiveCamera(cfg.fov, 1, 0.5, 400);
    this.pitch = THREE.MathUtils.degToRad(cfg.pitchDeg);
    this.dist = cfg.startDist;
    this.targetDist = cfg.startDist;
    this.focus = new THREE.Vector3();
    this.pan = new THREE.Vector3();
    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this.tmp = new THREE.Vector3();
  }

  setAspect(w, h) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }

  zoom(steps) {
    this.targetDist = THREE.MathUtils.clamp(this.targetDist * Math.pow(1.12, steps), this.cfg.minDist, this.cfg.maxDist);
  }

  /** Pan in screen pixels (middle drag); scaled with distance. */
  panBy(dx, dy, sens = 1) {
    const k = this.cfg.panSpeed * this.dist / 20 * sens;
    this.pan.x -= dx * k;
    this.pan.z -= dy * k / Math.sin(this.pitch);
    const max = 30;
    this.pan.clampLength(0, max);
  }

  recenter() { this.pan.set(0, 0, 0); }

  /** Smoothly follow a world position. */
  update(dt, target) {
    const k = 1 - Math.exp(-dt * 10);
    this.dist += (this.targetDist - this.dist) * (1 - Math.exp(-dt * 12));
    this.tmp.copy(target).add(this.pan);
    this.focus.lerp(this.tmp, k);
    const c = this.camera;
    c.position.set(this.focus.x, this.focus.y + Math.sin(this.pitch) * this.dist, this.focus.z + Math.cos(this.pitch) * this.dist);
    c.lookAt(this.focus);
    c.updateMatrixWorld();
  }

  snap(target) { this.focus.copy(target).add(this.pan); this.update(1, target); }

  /** Screen pixel to ground point using a height function (two refinement passes). */
  pickGround(px, py, w, h, heightAt) {
    this.ndc.set((px / w) * 2 - 1, -(py / h) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const o = this.ray.ray.origin, d = this.ray.ray.direction;
    let y = 0;
    for (let i = 0; i < 3; i++) {
      const t = (y - o.y) / d.y;
      const x = o.x + d.x * t, z = o.z + d.z * t;
      y = heightAt(x, z);
      if (i === 2) return { x, z, y };
    }
    return null;
  }
}
