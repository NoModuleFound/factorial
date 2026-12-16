// Loads src/data/*.json in the browser (fetch). Node tests read the same files with fs.

const FILES = ['items', 'recipes', 'machines', 'tech', 'theme', 'objectives'];

export async function loadData(base = './src/data/') {
  const entries = await Promise.all(FILES.map(async (f) => {
    const r = await fetch(base + f + '.json');
    if (!r.ok) throw new Error('missing data file ' + f);
    return [f, await r.json()];
  }));
  return Object.fromEntries(entries);
}
