// Keyboard, mouse, wheel and gamepad input -> actions and axes. Reads DOM events; no game logic.

export const KEYMAP = {
  KeyE: 'interact', KeyR: 'rotate', KeyQ: 'clear', Escape: 'menu', KeyM: 'mute',
  Tab: 'inventory', KeyI: 'inventory', KeyT: 'research', KeyO: 'ditherToggle', KeyP: 'ditherVolumes',
  Backquote: 'debugPanel', Space: 'recenter', KeyF: 'build', KeyN: 'minimapZoom',
  Digit1: 'slot1', Digit2: 'slot2', Digit3: 'slot3', Digit4: 'slot4', Digit5: 'slot5',
  Digit6: 'slot6', Digit7: 'slot7', Digit8: 'slot8', Digit9: 'slot9',
};

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.held = new Set();
    this.edges = new Set();
    this.mouse = { x: 0, y: 0, inside: false, left: false, right: false, middle: false };
    this.wheel = 0;
    this.pan = { x: 0, y: 0 };            // accumulated middle-drag pixels
    this.stick = { x: 0, y: 0 };          // virtual joystick (-1..1), set by the joystick
    this.enabled = true;
    this.device = matchMedia('(pointer:coarse)').matches ? 'touch' : 'desktop';
    this.bind();
  }

  bind() {
    addEventListener('keydown', (e) => {
      if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.code === 'Tab') e.preventDefault();
      if (!this.held.has(e.code) && KEYMAP[e.code]) this.edges.add(KEYMAP[e.code]);
      this.held.add(e.code);
    });
    addEventListener('keyup', (e) => this.held.delete(e.code));
    addEventListener('blur', () => this.held.clear());
    const c = this.canvas;
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('pointermove', (e) => {
      if (this.mouse.middle) { this.pan.x += e.movementX; this.pan.y += e.movementY; }
      this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.inside = true;
    });
    c.addEventListener('pointerleave', () => { this.mouse.inside = false; });
    c.addEventListener('pointerdown', (e) => {
      this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.inside = true;
      if (e.pointerType === 'touch') { this.edges.add('tap'); return; }
      if (e.button === 0) { this.mouse.left = true; this.edges.add('use'); }
      if (e.button === 1) { this.mouse.middle = true; e.preventDefault(); }
      if (e.button === 2) { this.mouse.right = true; this.edges.add('remove'); }
    });
    addEventListener('pointerup', (e) => {
      if (e.button === 0) this.mouse.left = false;
      if (e.button === 1) this.mouse.middle = false;
      if (e.button === 2) this.mouse.right = false;
    });
    c.addEventListener('wheel', (e) => { this.wheel += Math.sign(e.deltaY); e.preventDefault(); }, { passive: false });
  }

  /** Fire an action from UI (touch buttons). */
  pulse(action) { this.edges.add(action); }

  /** Consume a one-shot action. */
  take(action) {
    if (!this.edges.has(action)) return false;
    this.edges.delete(action);
    return true;
  }

  takeWheel() { const w = this.wheel; this.wheel = 0; return w; }
  takePan() { const p = { x: this.pan.x, y: this.pan.y }; this.pan.x = this.pan.y = 0; return p; }

  /** Movement axes in screen space (x right, y down), keyboard + stick + gamepad. */
  moveAxes() {
    const h = this.held;
    let x = (h.has('KeyD') || h.has('ArrowRight') ? 1 : 0) - (h.has('KeyA') || h.has('ArrowLeft') ? 1 : 0);
    let y = (h.has('KeyS') || h.has('ArrowDown') ? 1 : 0) - (h.has('KeyW') || h.has('ArrowUp') ? 1 : 0);
    x += this.stick.x; y += this.stick.y;
    const pad = this.gamepad();
    if (pad) { x += pad.x; y += pad.y; }
    const len = Math.hypot(x, y);
    return len > 1 ? { x: x / len, y: y / len } : { x, y };
  }

  get sprint() {
    return this.held.has('ShiftLeft') || this.held.has('ShiftRight') || Math.hypot(this.stick.x, this.stick.y) > 0.95;
  }

  gamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of pads) {
      if (!p) continue;
      const dz = (v) => (Math.abs(v) < 0.18 ? 0 : v);
      if (p.buttons[0] && p.buttons[0].pressed && !this.padA) this.edges.add('use');
      if (p.buttons[3] && p.buttons[3].pressed && !this.padY) this.edges.add('rotate');
      this.padA = p.buttons[0] && p.buttons[0].pressed;
      this.padY = p.buttons[3] && p.buttons[3].pressed;
      return { x: dz(p.axes[0] || 0), y: dz(p.axes[1] || 0) };
    }
    return null;
  }

  endFrame() { this.edges.clear(); }
}
