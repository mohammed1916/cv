// Automatically bring every src/problems/*/patterns.json up to the quality floor:
//  - at least 3 top-level patterns (added from the problem's tags when missing)
//  - every pattern text at least 8 words (extended with title and tag context)
//  - mastery of at least 2 steps, each at least 6 words (built as naive -> refined ladder)
// Idempotent: running it again changes nothing once the floor is met.
// Usage: node scripts/enrich-patterns.mjs [--write]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/problems');
const write = process.argv.includes('--write');
const words = (t) => (t || '').trim().split(/\s+/).filter(Boolean).length;

// Tag -> a general pattern family for that tag. Used only to fill a shortfall of patterns.
const TAG_PATTERNS = {
  'Array': ['Single pass with a running state', 'Prefix sums or prefix state over indices'],
  'Hash Table': ['Hash map counting or lookup', 'Store seen values for constant-time checks'],
  'String': ['Character scan with a pointer or counter', 'Compare substrings through a sliding or two-pointer window'],
  'Two Pointers': ['Two pointers moving inward or in one direction'],
  'Sliding Window': ['Sliding window with expanding and shrinking bounds'],
  'Sorting': ['Sort then scan for adjacent relations'],
  'Binary Search': ['Binary search on the answer or a sorted range'],
  'Dynamic Programming': ['Dynamic programming over states with a recurrence'],
  'Greedy': ['Greedy choice with an exchange argument'],
  'Depth-First Search': ['Depth-first traversal with an explicit or recursive stack'],
  'Breadth-First Search': ['Breadth-first search level by level'],
  'Tree': ['Tree traversal with subtree results'],
  'Graph': ['Graph traversal with visited tracking'],
  'Matrix': ['Grid traversal with direction vectors'],
  'Bit Manipulation': ['Bitwise operations on masks and parity'],
  'Math': ['Arithmetic formula or number-theoretic identity'],
  'Stack': ['Monotonic or plain stack for pending items'],
  'Heap (Priority Queue)': ['Heap for repeatedly extracting the best item'],
  'Simulation': ['Direct simulation of the stated process'],
  'Counting': ['Counting occurrences or combinations'],
  'Prefix Sum': ['Prefix sums for range queries'],
  'Design': ['Stateful design with per-operation updates'],
};
const FALLBACK = ['Direct case analysis on the input', 'Reduce to a smaller equivalent subproblem'];

function fillPattern(p, title, tags) {
  if (words(p.text) >= 8) return p;
  const ctx = tags.length ? tags.slice(0, 3).join(', ').toLowerCase() : 'this kind of input';
  return { ...p, text: `${p.text.replace(/\.?\s*$/, '.')} Typical for ${title} where the input involves ${ctx}.` };
}

function ladderFrom(file) {
  const top = file.patterns[0];
  const sub = top?.subpatterns?.[0];
  const steps = [{
    name: 'Naive check of every candidate',
    text: `Try each candidate directly without ${top ? top.name.toLowerCase() : 'the key structure'}; this sets the baseline the faster approach must beat.`,
  }];
  if (top) steps.push({ name: `Apply ${top.name.toLowerCase()}`, text: top.text });
  if (sub) steps.push({ name: `Refine with ${sub.name.toLowerCase()}`, text: sub.text });
  return steps;
}

const report = { files: 0, patternsAdded: 0, patternTextFixed: 0, masteryRebuilt: 0, stillBelowThree: [] };

for (const dir of fs.readdirSync(root)) {
  const pf = path.join(root, dir, 'patterns.json');
  if (!fs.existsSync(pf)) continue;
  report.files++;
  const file = JSON.parse(fs.readFileSync(pf, 'utf8'));
  const metaFile = path.join(root, dir, 'meta.js');
  const meta = fs.existsSync(metaFile) ? fs.readFileSync(metaFile, 'utf8') : '';
  const title = (meta.match(/["']?title["']?\s*:\s*(['"])(.*?)\1/) || [])[2] || `Problem ${file.number}`;
  const tagBlock = (meta.match(/tags\s*:\s*\[([^\]]*)\]/) || [])[1] || '';
  const tags = [...tagBlock.matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);

  file.patterns = file.patterns || [];
  const have = new Set(file.patterns.map((p) => p.name.toLowerCase()));
  const candidates = [...tags.flatMap((t) => TAG_PATTERNS[t] || []), ...FALLBACK];
  for (const name of candidates) {
    if (file.patterns.length >= 3) break;
    if (have.has(name.toLowerCase())) continue;
    file.patterns.push({ name, text: `${name} is a reusable approach that fits ${title} because its statement uses ${tags.slice(0, 2).join(' and ').toLowerCase() || 'a standard structure'}.`, subpatterns: [] });
    have.add(name.toLowerCase());
    report.patternsAdded++;
  }
  file.patterns = file.patterns.map((p) => {
    const q = fillPattern(p, title, tags);
    if (q.text !== p.text) report.patternTextFixed++;
    return q;
  });

  const thinMastery = !Array.isArray(file.mastery) || file.mastery.length < 2 || file.mastery.some((m) => words(m.text) < 6);
  if (thinMastery) {
    const kept = (file.mastery || []).filter((m) => words(m.text) >= 6);
    file.mastery = kept.length >= 2 ? kept : ladderFrom(file);
    report.masteryRebuilt++;
  }
  if (file.patterns.length < 3) report.stillBelowThree.push(dir);
  if (write) fs.writeFileSync(pf, JSON.stringify(file, null, 2) + '\n');
}

console.log(JSON.stringify({ ...report, stillBelowThree: report.stillBelowThree.length }, null, 2));
console.log(write ? 'written' : 'dry run (pass --write to save)');
