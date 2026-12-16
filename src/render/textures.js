// Procedural textures drawn on canvases (original art, nothing loaded from disk).
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

/** Runner surface: dark rubber with bright chevrons; scrolled by offset to animate. */
export function runnerTexture(accent) {
  const [c, g] = canvas(64, 64);
  g.fillStyle = '#2b2622'; g.fillRect(0, 0, 64, 64);
  g.fillStyle = accent;
  for (let k = 0; k < 2; k++) {        // chevrons point to +u (the direction of travel)
    const x = k * 32 + 8;
    g.beginPath(); g.moveTo(x, 14); g.lineTo(x + 14, 32); g.lineTo(x, 50); g.lineTo(x + 6, 50); g.lineTo(x + 20, 32); g.lineTo(x + 6, 14);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Soft round sprite for snowflakes. */
export function flakeTexture() {
  const [c, g] = canvas(32, 32);
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(c);
}

/** Bark: vertical furrows on a brown base (u around the trunk, v along it). */
export function barkTexture(seed, base = '#5b4434') {
  const [c, g] = canvas(64, 128), rand = mulberry32(seed);
  g.fillStyle = base; g.fillRect(0, 0, 64, 128);
  for (let i = 0; i < 40; i++) {
    const x = rand() * 64, w = 1 + rand() * 3;
    g.fillStyle = rand() < 0.6 ? 'rgba(20,12,6,0.45)' : 'rgba(255,235,200,0.12)';
    g.fillRect(x, 0, w, 128);
    g.fillRect(x - 1, rand() * 128, w + 2, 4 + rand() * 12);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
