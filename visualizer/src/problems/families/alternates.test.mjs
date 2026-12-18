// Each alternate method must agree with its problem's default solution, which is already checked
// against brute force. Inputs use the same JSON texts the visualizer accepts.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const load = p => import(`../Problem${p}/algorithm.js`);
const alt = p => import(`../Problem${p}/alternate.js`);
const rnd = (seed => () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)(11);
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));

const cases = {
  233: Array.from({ length: 120 }, (_, i) => String(i)).concat(['1000', '99999', '123456']),
  788: Array.from({ length: 300 }, (_, i) => JSON.stringify(i + 1)),
  2376: Array.from({ length: 200 }, (_, i) => JSON.stringify(i + 1)).concat(['5000', '9999']),
  2801: [['1', '9'], ['10', '99'], ['1', '1000'], ['100', '500'], ['12', '3456'], ['1', '9999']].map(([low, high]) => JSON.stringify({ low, high })),
  2827: [{ low: 10, high: 20, k: 3 }, { low: 1, high: 100, k: 1 }, { low: 100, high: 1000, k: 2 }, { low: 1, high: 3000, k: 7 }].map(o => JSON.stringify(o)),
  2999: [{ start: '1', finish: '6000', limit: 4, s: '124' }, { start: '15', finish: '215', limit: 6, s: '10' }, { start: '1000', finish: '2000', limit: 4, s: '3000' }, { start: '1', finish: '5000', limit: 9, s: '5' }].map(o => JSON.stringify(o)),
  3519: [{ l: '1', r: '100', b: 10 }, { l: '10', r: '99', b: 2 }, { l: '1', r: '500', b: 8 }, { l: '23', r: '28', b: 8 }].map(o => JSON.stringify(o)),
};
for (let i = 0; i < 40; i++) cases[3519].push(JSON.stringify({ l: String(ri(1, 900)), r: String(ri(900, 5000)), b: ri(2, 9) }));
for (let i = 0; i < 40; i++) { const s = String(ri(1, 9)) + String(ri(0, 9)); cases[2801].push(JSON.stringify({ low: String(ri(1, 99)), high: String(ri(100, 9999)) })); }

const sets = {
  215: Array.from({ length: 150 }, () => { const n = ri(1, 12); return JSON.stringify({ nums: Array.from({ length: n }, () => ri(-20, 20)), k: ri(1, n) }); }),
  462: Array.from({ length: 150 }, () => JSON.stringify(Array.from({ length: ri(1, 10) }, () => ri(1, 30)))),
  973: Array.from({ length: 150 }, () => { const n = ri(1, 12); return JSON.stringify({ points: Array.from({ length: n }, () => [ri(-9, 9), ri(-9, 9)]), k: ri(1, n) }); }),
  877: Array.from({ length: 120 }, () => { const n = 2 * ri(1, 3); let a; do { a = Array.from({ length: n }, () => ri(1, 6)); } while (a.reduce((x, y) => x + y, 0) % 2 === 0); return JSON.stringify(a); }),
};

const pairs = [
  [233, '233'], [788, '788'], [2376, '2376'], [2801, '2801'], [2827, '2827'], [2999, '2999'], [3519, '3519'],
];
for (const [p, key] of pairs) {
  test(`alternate for ${p} agrees with the default`, async () => {
    const d = await load(p); const a = await alt(p);
    for (const text of cases[key] || cases[p]) {
      const parsed = d.parseInput(text);
      const want = d.buildTrace(parsed).result;
      const got = a.solveAlternate(parsed);
      assert.equal(String(got), String(want), `${p} ${text}`);
    }
  });
}
for (const p of [215, 462, 973, 877]) {
  test(`alternate for ${p} agrees with the default`, async () => {
    const d = await load(p); const a = await alt(p);
    for (const text of sets[p]) {
      const parsed = d.parseInput(text);
      const want = d.buildTrace(parsed).result;
      const got = a.solveAlternate(parsed);
      assert.deepEqual(normalise(p, got), normalise(p, want), `${p} ${text}`);
    }
  });
}
function normalise(p, v) {
  if (p === 973) return [...v].map(q => q[0] * q[0] + q[1] * q[1]).sort((x, y) => x - y);
  return v;
}
