// Download a Poly Haven asset (CC0) into .cache/polyhaven/<id>/ (not committed).
// Usage: node tools/polyhaven.mjs <id> [kind=gltf|hdri|tex] [res=1k] [format]
//   gltf: the .gltf + .bin + textures; hdri: <id>_<res>.hdr; tex: the diff / nor_gl / arm (or rough) jpgs.
// Uses curl so the download goes through the session's HTTPS proxy.
import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const [id, kind = 'gltf', res = '1k'] = process.argv.slice(2);
if (!id) { console.error('usage: node tools/polyhaven.mjs <id> [gltf|hdri|tex] [res]'); process.exit(1); }
const root = new URL('..', import.meta.url).pathname;
const dir = join(root, '.cache/polyhaven', id);
mkdirSync(dir, { recursive: true });
const get = (url, path) => {
  if (existsSync(path)) return;
  mkdirSync(dirname(path), { recursive: true });
  execFileSync('curl', ['-sSfL', '--max-time', '600', '-o', path, url]);
  console.log('  ' + path.slice(root.length));
};
const files = JSON.parse(execFileSync('curl', ['-sSfL', `https://api.polyhaven.com/files/${id}`]).toString());
const info = JSON.parse(execFileSync('curl', ['-sSfL', `https://api.polyhaven.com/info/${id}`]).toString());
writeFileSync(join(dir, 'info.json'), JSON.stringify({ id, name: info.name, authors: info.authors, kind, res,
  url: `https://polyhaven.com/a/${id}`, license: 'CC0' }, null, 1));
if (kind === 'gltf') {
  const g = files.gltf[res].gltf;
  get(g.url, join(dir, `${id}_${res}.gltf`));
  for (const [p, f] of Object.entries(g.include)) get(f.url, join(dir, p));
} else if (kind === 'hdri') {
  get(files.hdri[res].hdr.url, join(dir, `${id}_${res}.hdr`));
} else {
  for (const map of ['Diffuse', 'nor_gl', 'arm', 'Rough', 'AO']) {
    const m = files[map]?.[res]?.jpg;
    if (m) get(m.url, join(dir, `${id}_${map.toLowerCase()}_${res}.jpg`));
  }
}
console.log(id, 'ok:', JSON.stringify({ name: info.name, authors: Object.keys(info.authors || {}) }));
