// Static configuration (read-only). Tunables for loop, camera, occlusion and rendering.

export const CONFIG = Object.freeze({
  tickHz: 60,
  seed: 20261215,
  autosaveSeconds: 45,
  saveKey: 'crw-save-v1',
  settingsKey: 'cr-settings',
  camera: Object.freeze({ pitchDeg: 58, fov: 40, minDist: 9, maxDist: 46, startDist: 22, panSpeed: 0.03 }),
  player: Object.freeze({ walk: 5.0, sprint: 8.5, radius: 0.3 }),
  chunk: 32,
  dither: Object.freeze({ inner: 0.10, outer: 0.22, maxFadeFoliage: 0.85, depthBias: 0.6,
    facilityIn: 0.3, facilityOut: 0.5, roofTarget: 1.0, wallNearTarget: 0.9, canopyRadius: 2.6 }),
});
