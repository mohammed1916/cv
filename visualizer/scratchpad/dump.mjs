import fs from 'fs';
import path from 'path';
const root = 'src/problems';
const dirs = fs.readdirSync(root).filter(d => /^Problem\d+(Canonical)?$/.test(d));
const rows = [];
for (const d of dirs) {
  const n = parseInt(d.match(/\d+/)[0]);
  const f = path.join(root, d, 'meta.js');
  if (!fs.existsSync(f)) { rows.push({d, n, err:'nometa'}); continue; }
  const src = fs.readFileSync(f, 'utf8');
  const mod = await import('file://' + path.resolve(f) + '?v=' + Date.now());
  const m = mod.meta || mod.default || {};
  rows.push({ d, n, num: m.number, title: m.title, slug: m.slug, desc: m.description });
}
const all = dirs.map(d => d);
// slugs across all
const slugMap = {};
for (const d of dirs) {
  const f = path.join(root, d, 'meta.js');
  if (!fs.existsSync(f)) continue;
  const mod = await import('file://' + path.resolve(f) + '?v=' + Date.now());
  const m = mod.meta || mod.default || {};
  if (!m.slug) continue;
  (slugMap[m.slug] ||= []).push(d);
}
const inRange = rows.filter(r => r.n >= 2200 && r.n <= 3999 && !['Problem2795','Problem2756'].includes(r.d));
fs.writeFileSync('scratchpad/rows.json', JSON.stringify(inRange, null, 0));
fs.writeFileSync('scratchpad/slugs.json', JSON.stringify(slugMap));
console.log('inRange', inRange.length, 'errs', inRange.filter(r=>r.err).length);
const numMismatch = inRange.filter(r => String(r.num) !== String(r.n));
console.log('numMismatch', numMismatch.length, numMismatch.map(r=>r.d+':'+r.num).slice(0,50).join(' '));
