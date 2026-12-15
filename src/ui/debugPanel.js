// Occlusion dither debug panel (` key): radii, max fade, depth bias, facility fade times.
import { $ } from './dom.js';

const FIELDS = [
  ['inner', 0, 0.4, 0.01], ['outer', 0.02, 0.6, 0.01], ['maxFadeFoliage', 0, 1, 0.01],
  ['depthBias', 0, 4, 0.05], ['facilityIn', 0.05, 2, 0.05], ['facilityOut', 0.05, 2, 0.05], ['canopyRadius', 0, 6, 0.1],
];

export class DebugPanel {
  constructor(dither) {
    this.d = dither;
    this.el = $('debug');
    this.el.innerHTML = '<b>Occlusion dither</b>' + FIELDS.map(([k, a, b, s]) =>
      `<label>${k} <input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${dither.cfg[k]}"></label>`).join('') +
      '<div id="dbg-info" style="opacity:.7"></div>';
    this.el.addEventListener('input', (e) => {
      const k = e.target.dataset.k;
      if (!k) return;
      dither.cfg[k] = +e.target.value;
      if (k === 'maxFadeFoliage') dither.setFoliageMaxFade(+e.target.value);
    });
    this.info = this.el.querySelector('#dbg-info');
  }

  toggle() { this.el.classList.toggle('hidden'); }

  update(text) { if (!this.el.classList.contains('hidden')) this.info.textContent = text; }
}
