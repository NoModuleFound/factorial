// Procedural textures drawn on canvases (original art, nothing loaded from disk).
import * as THREE from 'three';
import { mulberry32 } from '../core/rng.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

/** A card of overlapping leaves with transparent gaps (alpha-tested). */
export function leafCardTexture(seed, colors) {
  const [c, g] = canvas(256, 256);
  const rand = mulberry32(seed);
  for (let i = 0; i < 70; i++) {
    const r = 128 * Math.sqrt(rand()) * 0.85, a = rand() * Math.PI * 2;
    const x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r;
    const s = 16 + rand() * 18;
    g.save(); g.translate(x, y); g.rotate(rand() * Math.PI * 2);
    g.fillStyle = colors[Math.floor(rand() * colors.length)];
    g.beginPath();
    g.moveTo(0, -s); g.quadraticCurveTo(s * 0.7, -s * 0.2, 0, s); g.quadraticCurveTo(-s * 0.7, -s * 0.2, 0, -s);
    g.fill();
    g.strokeStyle = 'rgba(60,30,10,0.35)'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, -s * 0.8); g.lineTo(0, s * 0.8); g.stroke();
    g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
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
