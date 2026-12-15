// Cable lines between connected posts; rebuilt when the power topology changes.
import * as THREE from 'three';

export class WireView {
  constructor(scene, yOf) {
    this.scene = scene; this.yOf = yOf;
    this.mat = new THREE.LineBasicMaterial({ color: 0x2a2018 });
    this.lines = null;
  }

  rebuild(networks) {
    if (this.lines) { this.scene.remove(this.lines); this.lines.geometry.dispose(); }
    const pts = [];
    for (const net of networks) {
      const ps = net.posts;
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const a = ps[i], b = ps[j];
        if (Math.hypot(a.x - b.x, a.y - b.y) > a.def.reach) continue;
        const ya = this.yOf(a) + 3.08, yb = this.yOf(b) + 3.08;
        // three-segment sag
        const seg = 4;
        for (let s = 0; s < seg; s++) {
          const t0 = s / seg, t1 = (s + 1) / seg;
          const sag = (t) => -Math.sin(t * Math.PI) * 0.35;
          pts.push(a.x + 0.5 + (b.x - a.x) * t0, ya + (yb - ya) * t0 + sag(t0), a.y + 0.5 + (b.y - a.y) * t0);
          pts.push(a.x + 0.5 + (b.x - a.x) * t1, ya + (yb - ya) * t1 + sag(t1), a.y + 0.5 + (b.y - a.y) * t1);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.lines = new THREE.LineSegments(g, this.mat);
    this.lines.frustumCulled = false;
    this.scene.add(this.lines);
  }
}
