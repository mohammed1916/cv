// Upgrade src/problems/*/patterns.json:
//  1. Nest variant-named patterns/subpatterns under the closest sibling at any depth
//     (kept, not deleted), so variants become 3rd/4th-level subpatterns.
//  2. Expand thin mastery into a naive -> optimal ladder built from the file's own patterns.
// Usage: node scripts/upgrade-patterns.mjs [--write]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/problems');
const write = process.argv.includes('--write');
const VARIANT = /\b(variant|version|variation)\b/i;
const STOP = new Set(['variant', 'version', 'variation', 'second', 'first', 'the', 'of', 'a', 'and', 'in', 'to', 'with', 'by', 'for']);

// Prefix stemming so "recursive" matches "recursion" and "memoised" matches "memoisation".
const tokens = (s) => new Set(s.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t && !STOP.has(t)).map((t) => t.slice(0, 5)));
const overlap = (a, b) => { let n = 0; for (const t of a) if (b.has(t)) n++; return n; };

// Nest a variant node under the sibling with the best token overlap (recursively searching deeper).
function findHost(nodes, name) {
  const want = tokens(name);
  let best = null;
  const walk = (list) => {
    for (const n of list) {
      if (VARIANT.test(n.name)) continue;
      const score = overlap(tokens(n.name), want);
      if (score > 0 && (!best || score > best.score)) best = { node: n, score };
      if (n.subpatterns?.length) walk(n.subpatterns);
    }
  };
  walk(nodes);
  return best?.node ?? null;
}

function nestVariants(patterns) {
  const changes = [];
  // Subpatterns first so variants inside a pattern can move to a deeper level.
  const detach = (list, owner) => {
    for (let i = list.length - 1; i >= 0; i--) {
      const n = list[i];
      if (n.subpatterns?.length) detach(n.subpatterns, n);
      if (VARIANT.test(n.name)) {
        // Prefer the closest matching node anywhere in the file; otherwise the enclosing parent.
        const host = findHost(patterns.filter((p) => p !== n), n.name) ?? (owner && owner !== n ? owner : null);
        if (host && host !== n) {
          list.splice(i, 1);
          host.subpatterns = host.subpatterns || [];
          host.subpatterns.push({ name: n.name, text: n.text, subpatterns: n.subpatterns || [] });
          changes.push(`${n.name} -> under ${host.name}`);
        }
      }
    }
  };
  detach(patterns, null);
  return changes;
}

function ladder(file) {
  const top = file.patterns[0];
  const sub = top?.subpatterns?.[0];
  const naive = {
    name: 'Naive check of every candidate',
    text: `Try each candidate directly without using ${top ? top.name.toLowerCase() : 'the key structure'}; this is the baseline to beat.`,
  };
  const mid = top
    ? { name: `Apply ${top.name.toLowerCase()}`, text: top.text }
    : null;
  const best = sub
    ? { name: `Refine with ${sub.name.toLowerCase()}`, text: sub.text }
    : null;
  return [naive, mid, best].filter(Boolean);
}

const thinStep = (m) => !m || (m.text || '').split(/\s+/).length < 6;
const report = { files: 0, nested: 0, expanded: 0, examples: [] };

for (const dir of fs.readdirSync(root)) {
  const f = path.join(root, dir, 'patterns.json');
  if (!fs.existsSync(f)) continue;
  const file = JSON.parse(fs.readFileSync(f, 'utf8'));
  report.files++;
  const changes = nestVariants(file.patterns || []);
  if (changes.length) {
    report.nested += changes.length;
    if (report.examples.length < 8) report.examples.push(`${dir}: ${changes.join('; ')}`);
  }
  if (!Array.isArray(file.mastery) || file.mastery.length < 2 || file.mastery.some(thinStep)) {
    const keep = (file.mastery || []).filter((m) => !thinStep(m));
    const ladderSteps = ladder(file);
    file.mastery = keep.length >= 2 ? keep : ladderSteps;
    report.expanded++;
  }
  if (write) fs.writeFileSync(f, JSON.stringify(file, null, 2) + '\n');
}

console.log(JSON.stringify(report, null, 2));
console.log(write ? 'written' : 'dry run (pass --write to save)');
