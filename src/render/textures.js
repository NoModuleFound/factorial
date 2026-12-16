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

/**
 * Broadleaf twig spray for one leaf card: a forked twig with many small leaves, each shaded from its
 * midrib outwards. Alpha-tested; the card spans about 1.2 m so one leaf is a few centimetres.
 */
export function leafSprayTexture(seed, colors) {
  const S = 256, [c, g] = canvas(S, S), rand = mulberry32(seed);
  const twigs = [];
  g.strokeStyle = '#4a3526'; g.lineCap = 'round';
  for (let k = 0; k < 5; k++) {          // fork from the bottom centre
    const a = -Math.PI / 2 + (k - 2) * 0.42 + (rand() - 0.5) * 0.2, len = S * (0.32 + rand() * 0.12);
    const x0 = S / 2, y0 = S * 0.94, x1 = x0 + Math.cos(a) * len * 1.25, y1 = y0 + Math.sin(a) * len * 1.6;
    g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + (rand() - 0.5) * 30, (y0 + y1) / 2, x1, y1); g.stroke();
    twigs.push([x0, y0, x1, y1]);
  }
  for (let i = 0; i < 190; i++) {
    const [x0, y0, x1, y1] = twigs[i % twigs.length], t = 0.15 + rand() * 0.9;
    const x = x0 + (x1 - x0) * t + (rand() - 0.5) * 34, y = y0 + (y1 - y0) * t + (rand() - 0.5) * 34;
    if (Math.hypot(x - S / 2, y - S / 2) > S * 0.49) continue;
    const s = 7 + rand() * 7, col = new THREE.Color(colors[Math.floor(rand() * colors.length)]);
    col.offsetHSL((rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.12);
    g.save(); g.translate(x, y); g.rotate(Math.atan2(y - y0, x - x0) + Math.PI / 2 + (rand() - 0.5) * 1.6);
    const grad = g.createLinearGradient(-s * 0.5, 0, s * 0.5, 0);
    grad.addColorStop(0, '#' + col.clone().offsetHSL(0, 0, -0.1).getHexString());
    grad.addColorStop(0.5, '#' + col.getHexString());
    grad.addColorStop(1, '#' + col.clone().offsetHSL(0, 0, 0.08).getHexString());
    g.fillStyle = grad;
    g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * 0.62, -s * 0.15, 0, s * 0.85); g.quadraticCurveTo(-s * 0.62, -s * 0.15, 0, -s); g.fill();
    g.strokeStyle = 'rgba(70,40,15,0.45)'; g.lineWidth = 0.8;
    g.beginPath(); g.moveTo(0, -s * 0.8); g.lineTo(0, s * 0.8); g.stroke();
    g.restore();
  }
  return cardTexture(c);
}

/** Conifer frond: a stem along u (base at u = 0) with needles angled forward; optional snow on top. */
export function needleTexture(seed, snow) {
  const W = 256, H = 128, [c, g] = canvas(W, H), rand = mulberry32(seed);
  const greens = ['#2f4a2c', '#3a5a34', '#28402a', '#46663b', '#344f30'];
  const env = (u) => Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.7 * (1 - u * 0.45);   // frond outline
  const snowy = ['#eef2f5', '#dde5ec', '#f7f9fb'];
  // With snow, needles on the upper half of each shoot (v < 0.5, the card's top when it droops) are mostly white.
  const twig = (x0, y0, len, ang, width) => {
    const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
    g.strokeStyle = '#4b3a28'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    for (let i = 0; i < len / 1.6; i++) {
      const t = i / (len / 1.6), px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t, nl = width * env(t) * (0.6 + rand() * 0.5);
      for (const side of [-1, 1]) {
        const a = ang + side * (0.9 + rand() * 0.35);
        const white = snow && rand() < (Math.sin(a) < 0 ? 0.7 : 0.12) * (0.5 + env(t));
        g.strokeStyle = white ? snowy[Math.floor(rand() * 3)] : greens[Math.floor(rand() * greens.length)];
        g.lineWidth = white ? 2 + rand() * 1.5 : 1.3 + rand();
        g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a) * nl, py + Math.sin(a) * nl); g.stroke();
      }
    }
  };
  twig(4, H / 2, W - 10, 0, H * 0.36);
  for (let k = 0; k < 7; k++) {          // side shoots
    const u = 0.12 + k * 0.11, side = k % 2 ? 1 : -1;
    twig(4 + u * (W - 10), H / 2, (W - 10) * (1 - u) * 0.45, side * (0.75 + rand() * 0.2), H * 0.2);
  }
  if (snow) {                            // a few soft clumps lying along the stem
    for (let i = 0; i < 14; i++) {
      const u = 0.15 + rand() * 0.7, x = 6 + u * (W - 12), y = H / 2 - rand() * H * 0.12;
      g.fillStyle = 'rgba(244,247,250,0.9)';
      g.beginPath(); g.ellipse(x, y, 6 + rand() * 10, 2 + rand() * 3, (rand() - 0.5) * 0.3, 0, Math.PI * 2); g.fill();
    }
  }
  return cardTexture(c);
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

function cardTexture(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
