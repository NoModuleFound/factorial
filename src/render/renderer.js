// WebGL2 renderer, scene and resize handling.
import * as THREE from 'three';

export class Renderer {
  constructor(canvas, quality = 'auto') {
    const low = quality === 'low' || (quality === 'auto' && matchMedia('(pointer:coarse)').matches);
    this.low = low;
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: !low, powerPreference: 'high-performance' });
    this.gl.setPixelRatio(Math.min(devicePixelRatio, low ? 1.25 : 2));
    this.gl.shadowMap.enabled = true;
    this.gl.shadowMap.type = THREE.PCFSoftShadowMap;
    this.gl.toneMapping = THREE.ACESFilmicToneMapping;
    this.gl.toneMappingExposure = 1.05;
    this.scene = new THREE.Scene();
    this.size = { w: 1, h: 1 };
    this.listeners = [];
    this.onResize = () => this.resize();
    addEventListener('resize', this.onResize);
    this.resize();
  }

  /** Register a callback (w, h, pixelRatio) for size changes (camera aspect, dither uniforms). */
  onSize(fn) { this.listeners.push(fn); fn(this.size.w, this.size.h, this.gl.getPixelRatio()); }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.size = { w, h };
    this.gl.setSize(w, h, false);
    for (const fn of this.listeners) fn(w, h, this.gl.getPixelRatio());
  }

  render(camera) { this.gl.render(this.scene, camera); }

  dispose() { removeEventListener('resize', this.onResize); this.gl.dispose(); }
}
