// Write the static per-problem data the app reads, so nothing scans or imports every problem at runtime.
//
//   public/problem-data/<N>.json   { similar, patterns, mastery, python }  one file per problem with any data;
//                                  fetched when that problem is opened or used as a comparison
//   src/generated/problem-meta.json { "<N>": { number, title, slug, difficulty, tags, description, accent } }
//                                  from problems/ProblemN/meta.js; the catalogue and links read this
//
// Inputs: src/problems/Problem<N>/{similar.json, patterns.json, meta.js, algorithm.js}
// Run by hand after any of those change:  npm run gen:problem-data
// The outputs are committed, so builds and dev never regenerate them.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const problemsDir = path.resolve('src/problems');
const outDir = path.resolve('public/problem-data');
const metaOut = path.resolve('src/generated/problem-meta.json');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(path.dirname(metaOut), { recursive: true });

const readJson = file => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null);

// algorithm.js exports `python` as a string. Importing it reads only that export.
async function pythonOf(file) {
  try {
    const mod = await import(pathToFileURL(file).href);
    return typeof mod.python === 'string' ? mod.python : null;
  } catch (error) {
    console.warn(`skipped python for ${file}: ${error.message.split('\n')[0]}`);
    return null;
  }
}

const meta = {};
let withData = 0;
for (const dir of fs.readdirSync(problemsDir).sort()) {
  const match = /^Problem(\d+)$/.exec(dir);
  if (!match) continue;
  const number = match[1];
  const folder = path.join(problemsDir, dir);

  const metaFile = path.join(folder, 'meta.js');
  if (fs.existsSync(metaFile)) {
    const mod = await import(pathToFileURL(metaFile).href);
    const m = mod.meta ?? mod.default ?? {};
    if (m.number && m.slug) meta[number] = m;
  }

  const similar = readJson(path.join(folder, 'similar.json'))?.similar ?? [];
  const patternFile = readJson(path.join(folder, 'patterns.json'));
  const patterns = patternFile?.patterns ?? [];
  const mastery = patternFile?.mastery ?? [];
  const algorithmFile = path.join(folder, 'algorithm.js');
  const python = fs.existsSync(algorithmFile) ? await pythonOf(algorithmFile) : null;

  if (python && meta[number]) meta[number] = { ...meta[number], hasCode: true };
  if (!similar.length && !patterns.length && !mastery.length && !python) continue;
  fs.writeFileSync(path.join(outDir, `${number}.json`), JSON.stringify({ similar, patterns, mastery, python }));
  withData++;
}

fs.writeFileSync(metaOut, JSON.stringify(meta));
// Small file for links and card checks: title, slug and whether code exists. Kept apart from the full metadata
// so pages that only link to problems do not load every description.
const links = Object.fromEntries(Object.entries(meta).map(([n, m]) => [n, { title: m.title ?? '', slug: m.slug, hasCode: m.hasCode === true }]));
fs.writeFileSync(path.resolve('src/generated/problem-links.json'), JSON.stringify(links));
console.log(JSON.stringify({ problemsWithData: withData, problemsWithMeta: Object.keys(meta).length }));
