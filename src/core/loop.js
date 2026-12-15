// Fixed-timestep loop: simulation ticks at a fixed rate, rendering once per animation frame.

export class Loop {
  /** @param {{hz:number, tick:(dt:number)=>void, frame:(dt:number, alpha:number)=>void}} o */
  constructor({ hz = 60, tick, frame, maxSteps = 5 }) {
    this.step = 1 / hz; this.tick = tick; this.frame = frame; this.maxSteps = maxSteps;
    this.acc = 0; this.last = 0; this.running = false; this.paused = false;
    this.speed = 1;
    this.onFrame = (t) => this.run(t);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    requestAnimationFrame(this.onFrame);
  }

  run(now) {
    if (!this.running) return;
    requestAnimationFrame(this.onFrame);
    const dt = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    if (!this.paused) {
      this.acc += dt * this.speed;
      let n = 0;
      while (this.acc >= this.step && n < this.maxSteps) { this.tick(this.step); this.acc -= this.step; n++; }
      if (n === this.maxSteps) this.acc = 0;     // drop backlog rather than spiral
    }
    this.frame(dt, this.acc / this.step);
  }
}
