import test from 'node:test';
import assert from 'node:assert/strict';
import { story743 } from './story.js';
import { storyContract } from '../../components/shared/graphStory/storyKit.js';
import localPresets from '../../config/examples/local--743.js';

// Independent reference: Bellman-Ford does not share Dijkstra's heap logic, so agreement is meaningful.
function bellmanFord({ n, k, times }) {
  const dist = Array(n + 1).fill(Infinity);
  dist[k] = 0;
  for (let pass = 0; pass < n - 1; pass++)
    for (const [u, v, w] of times)
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
  const worst = Math.max(...dist.slice(1));
  return worst === Infinity ? -1 : worst;
}

const presets = localPresets.map(p => ({ label: p.label, input: { n: p.n, k: p.k, times: p.times } }));

// Seeded LCG so the random graphs are the same on every run.
let seed = 7;
const rnd = m => (seed = (seed * 1103515245 + 12345) % 2 ** 31) % m;
const random = Array.from({ length: 200 }, () => {
  const n = 1 + rnd(7), times = [], seen = new Set();
  for (let i = 0; i < rnd(14); i++) {
    const u = 1 + rnd(n), v = 1 + rnd(n);
    if (u !== v && !seen.has(`${u},${v}`)) { seen.add(`${u},${v}`); times.push([u, v, rnd(10)]); }
  }
  return { n, k: 1 + rnd(n), times };
});

test('743 story matches Bellman-Ford on presets and 200 random graphs, and every kind is reached', () => {
  const failures = storyContract(story743, { presets, random, oracle: bellmanFord });
  assert.deepEqual(failures, []);
});

test('743 story declares every kind with a resolved code line', () => {
  for (const [kind, k] of Object.entries(story743.kinds)) {
    assert.ok(k.activeLine > 0, `${kind} has an active line`);
    assert.ok(k.pythonLine > 0, `${kind} has a Python line`);
  }
});

test('743 story speaks plain words, not symbols, for a worked preset', () => {
  const run = story743.build(presets[0].input);
  const spoken = run.frames.map(step => story743.tutorial({ run, step }).spoken.impact ?? '');
  for (const text of spoken) assert.doesNotMatch(text, /[\[\]{}()=<>]/, text);
});

test('743 trace declares every changed state key in its frame writes', async () => {
  const { verifyTrace } = await import('../../components/shared/graphStory/storyKit.js');
  for (const input of [...presets.map(p => p.input), ...random]) {
    assert.deepEqual(verifyTrace(story743, story743.build(input)), []);
  }
});

test('structural sharing: unchanged keys reuse the previous frame object', () => {
  const run = story743.build(presets[0].input);
  const pop = run.frames.findIndex((f, i) => i > 0 && f.kind === 'pop');
  assert.ok(pop > 0, 'preset has a pop frame');
  assert.equal(run.frames[pop].dist, run.frames[pop - 1].dist, 'dist unchanged by a pop is shared');
});
