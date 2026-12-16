// Sun, hemisphere light, HDRI strength, fog and sky colour driven by the sim climate (read only).
// Lights go into `root`; fog, background and environment strength belong to the scene itself.
import * as THREE from 'three';

export class Sky {
  constructor(root, theme, lowQuality, scene = root) {
    const p = theme.palette;
    this.scene = scene;
    this.dayFog = new THREE.Color(p.fog); this.snowFog = new THREE.Color(p.fogSnow);
    this.nightFog = new THREE.Color('#3a4a66');
    scene.background = new THREE.Color(p.sky);
    scene.fog = new THREE.Fog(this.dayFog.clone(), 45, 150);
    this.hemi = new THREE.HemisphereLight('#f2eee4', '#5a4a3a', 0.5);
    root.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#ffd9a0', 2.2);
    this.sun.castShadow = true;
    const s = lowQuality ? 1024 : 2048;
    this.sun.shadow.mapSize.set(s, s);
    const sc = this.sun.shadow.camera;
    sc.left = -36; sc.right = 36; sc.top = 36; sc.bottom = -36; sc.near = 1; sc.far = 160;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.04;
    root.add(this.sun, this.sun.target);
    this.col = new THREE.Color();
    this.hemiDay = new THREE.Color('#f2eee4'); this.hemiNight = new THREE.Color('#7d93bd');
    this.groundDay = new THREE.Color('#5a4a3a'); this.groundNight = new THREE.Color('#2a3448');
    this.sunDay = new THREE.Color('#fff0d8'); this.sunNight = new THREE.Color('#9fb6e0');
  }

  /** @param climate sim Climate @param focus Vector3 the camera looks at @param snowiness 0..1 */
  update(climate, focus, snowiness) {
    const day = climate.daylight;
    const ang = ((climate.hour - 6) / 12) * Math.PI;
    const elev = Math.max(0.25, Math.sin(ang));
    this.sun.position.set(focus.x + Math.cos(ang) * 50, focus.y + elev * 70, focus.z - 30);
    this.sun.target.position.copy(focus);
    const k = Math.min(1, day * 1.5);
    this.sun.intensity = 0.35 + 2.3 * day;
    this.hemi.intensity = 0.3 + 0.2 * day;                  // most daylight ambient now comes from the HDRI
    this.scene.environmentIntensity = 0.12 + 0.75 * day;
    this.sun.color.copy(this.sunNight).lerp(this.sunDay, k);
    this.hemi.color.copy(this.hemiNight).lerp(this.hemiDay, k);
    this.hemi.groundColor.copy(this.groundNight).lerp(this.groundDay, k);
    this.col.copy(this.dayFog).lerp(this.snowFog, snowiness).lerp(this.nightFog, 1 - Math.min(1, day * 1.6));
    this.scene.fog.color.copy(this.col);
    this.scene.background.copy(this.col);
    const snow = climate.snowfall;
    this.scene.fog.near = 40 - snow * 15; this.scene.fog.far = 150 - snow * 60;
  }
}
