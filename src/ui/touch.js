// Touch controls: show on coarse pointers, buttons pulse input actions, pinch zoom.
import { $ } from './dom.js';
import { Joystick } from '../player/joystick.js';

export class TouchControls {
  constructor(input, canvas) {
    this.root = $('touch');
    if (input.device !== 'touch') return;
    this.root.classList.remove('hidden');
    this.stick = new Joystick($('stick'), $('knob'), input);
    this.root.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      e.preventDefault();
      input.pulse(b.dataset.act);
      if (b.dataset.act === 'use') input.mouse.left = true;
    });
    this.root.addEventListener('pointerup', () => { input.mouse.left = false; });
    const pts = new Map();
    let last = 0;
    canvas.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') pts.set(e.pointerId, e); });
    canvas.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, e);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        if (last) input.wheel += (last - d) / 40;
        last = d;
      }
    });
    const up = (e) => { pts.delete(e.pointerId); last = 0; };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    this.checkOrientation();
    addEventListener('resize', () => this.checkOrientation());
  }

  checkOrientation() { $('rotate').classList.toggle('hidden', innerWidth >= innerHeight); }
}
