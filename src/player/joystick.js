// On-screen virtual joystick (touch). Writes normalised axes into input.stick.

export class Joystick {
  constructor(base, knob, input) {
    this.base = base; this.knob = knob; this.input = input;
    this.id = null;
    base.addEventListener('pointerdown', (e) => { this.id = e.pointerId; base.setPointerCapture(e.pointerId); this.move(e); });
    base.addEventListener('pointermove', (e) => { if (e.pointerId === this.id) this.move(e); });
    const end = (e) => { if (e.pointerId === this.id) this.reset(); };
    base.addEventListener('pointerup', end);
    base.addEventListener('pointercancel', end);
  }

  move(e) {
    const r = this.base.getBoundingClientRect();
    const rad = r.width / 2;
    let dx = (e.clientX - (r.left + rad)) / rad, dy = (e.clientY - (r.top + rad)) / rad;
    const len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }
    this.input.stick.x = dx; this.input.stick.y = dy;
    this.knob.style.transform = `translate(${dx * rad * 0.6}px, ${dy * rad * 0.6}px)`;
  }

  reset() {
    this.id = null;
    this.input.stick.x = this.input.stick.y = 0;
    this.knob.style.transform = '';
  }
}
