// Tiny DOM helpers shared by UI modules.

export const $ = (id) => document.getElementById(id);

export function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

/** Slot HTML: colour swatch, short name, count. */
export function slotHTML(items, item, count, extra = '') {
  if (!item) return `<div class="slot" ${extra}></div>`;
  const d = items[item] || { name: item, color: '#888' };
  return `<div class="slot" ${extra} data-tip="${esc(d.name)}"><span class="sw" style="background:${d.color}"></span>${esc(shortName(d.name))}${count != null ? `<span class="n">${count}</span>` : ''}</div>`;
}

export function shortName(name) {
  return name.length > 9 ? name.split(' ').map((w) => w.slice(0, 5)).join(' ') : name;
}

export function ingredientsText(items, map) {
  return Object.entries(map).map(([k, n]) => `${n} ${items[k] ? items[k].name : k}`).join(', ');
}
