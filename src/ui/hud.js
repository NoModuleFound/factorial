// HUD: top bars (power, temperature, research, beacon), wind compass, clock, status, prompt, toasts.
import { $ } from './dom.js';

export class Hud {
  constructor(events) {
    this.el = $('hud');
    this.bars = {};
    for (const k of ['power', 'warmth', 'research', 'beacon']) {
      const b = $('b-' + k);
      this.bars[k] = { root: b, fill: b.querySelector('i'), text: b.querySelector('b') };
    }
    this.compass = $('compass'); this.clock = $('clock'); this.status = $('status');
    this.promptEl = $('prompt'); this.toasts = $('toasts'); this.frost = $('frost');
    this.compass.innerHTML = '<svg viewBox="-50 -50 100 100"><circle r="44" fill="#0007" stroke="#fff4"/><text y="-30" text-anchor="middle" fill="#fff" font-size="12">N</text><g id="windArrow"><path d="M0 -30 L7 10 L0 4 L-7 10Z" fill="#ffd37a"/></g><text id="windTxt" y="34" text-anchor="middle" fill="#fff" font-size="11">wind</text></svg>';
    this.arrow = this.compass.querySelector('#windArrow'); this.windTxt = this.compass.querySelector('#windTxt');
    this.t = 0;
    events.on('toast', (msg) => this.toast(msg));
  }

  show(on) { this.el.classList.toggle('hidden', !on); }

  setBar(k, frac, text, low = false) {
    const b = this.bars[k];
    b.fill.style.width = Math.max(0, Math.min(1, frac)) * 100 + '%';
    b.text.textContent = text;
    b.root.classList.toggle('low', low);
  }

  toast(msg, ms = 2500) {
    const d = document.createElement('div');
    d.className = 'toast'; d.textContent = msg;
    this.toasts.appendChild(d);
    while (this.toasts.children.length > 4) this.toasts.firstChild.remove();
    setTimeout(() => d.remove(), ms);
  }

  setPrompt(text) {
    if (this.promptEl.textContent !== text) this.promptEl.textContent = text;
    this.promptEl.classList.toggle('on', !!text);
  }

  /** Refresh at ~5 Hz from the game state (read only). */
  update(dt, game, extra) {
    this.t += dt;
    if (this.t < 0.2) return;
    this.t = 0;
    const net = game.power.summary(), c = game.climate, p = game.player, r = game.research, b = game.world.beacon;
    const sat = net.satisfaction;
    this.setBar('power', net.demand > 0 ? sat : 1, net.demand > 0 ? `${Math.round(net.supply)}/${Math.round(net.demand)} kW` : 'idle', sat < 0.999);
    const temp = game.temperatureAt(p.x, p.y);
    this.setBar('warmth', (temp + 20) / 35, `${temp.toFixed(0)} C`, temp < 0);
    const cur = r.current;
    this.setBar('research', r.progress(), cur ? game.data.tech[cur].name : 'none (T)');
    this.setBar('beacon', b.charge / b.goal, Math.floor((b.charge / b.goal) * 100) + '%');
    const h = Math.floor(c.hour), m = Math.floor((c.hour % 1) * 60);
    this.clock.textContent = `Day ${c.day + 1}  ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    this.arrow.setAttribute('transform', `rotate(${(c.time * 3) % 360}) scale(${0.6 + c.wind * 0.5})`);
    this.windTxt.textContent = `wind ${Math.round(c.wind * 100)}%`;
    this.status.textContent = extra || '';
    this.frost.style.opacity = String(Math.max(0, Math.min(0.8, -temp / 25)));
  }
}
