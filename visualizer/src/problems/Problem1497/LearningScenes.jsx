import { buildTrace } from './algorithm';
import { EDGE_CASES, OPERATIONS, mod, getLearningSteps } from './learningSteps';

export { getLearningSteps };

const chip = (hot, extra = {}) => ({
  minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  ...extra,
});

// Class counts as a row of cells. Highlighted classes are the ones the current step compares.
function ClassRow({ counts, highlight = [] }) {
  return <table className="guided-table" aria-label="Remainder class counts">
    <thead><tr><th>Class</th>{counts.map((_, r) => <th key={r}>{r}</th>)}</tr></thead>
    <tbody><tr><th>Count</th>{counts.map((c, r) => <td key={r} data-class={r} data-highlight={highlight.includes(r) || undefined}
      style={highlight.includes(r) ? { fontWeight: 700 } : undefined}>{c}</td>)}</tr></tbody>
  </table>;
}

// Classes as chips. marks maps a class to a caption; marked classes are highlighted.
function ClassStrip({ k, counts, marks = {}, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {Array.from({ length: k }, (_, r) => {
      const hot = Object.prototype.hasOwnProperty.call(marks, r);
      return <div key={r} data-class={r} data-highlight={hot || undefined} style={chip(hot, { minWidth: 60 })}>
        <div>class {r}</div>
        {counts && <div>count {counts[r]}</div>}
        {hot && <small>{marks[r]}</small>}
      </div>;
    })}
  </div>;
}

// Partner classes: row r is paired with (k - r) mod k. Highlighted columns are the ones named in the step.
function PartnerTable({ k, hot = [] }) {
  const range = Array.from({ length: k }, (_, r) => r);
  return <table className="guided-table" aria-label="Partner classes">
    <thead><tr><th>Class r</th>{range.map(r => <th key={r}>{r}</th>)}</tr></thead>
    <tbody><tr><th>Partner (k - r) mod k</th>{range.map(r => <td key={r} data-highlight={hot.includes(r) || undefined}
      style={hot.includes(r) ? { fontWeight: 700 } : undefined}>{(k - r) % k}</td>)}</tr></tbody>
  </table>;
}

// Input values with their remainders. Highlighted positions are the ones the step uses.
function ValueCells({ arr, k, hot = [], label = 'Input values' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {arr.map((value, i) => <div key={i} data-index={i} data-highlight={hot.includes(i) || undefined}
      style={chip(hot.includes(i), { minWidth: 56 })}>
      <div>{value}</div><small>mod {k} = {mod(value, k)}</small>
    </div>)}
  </div>;
}

// An edge scene replays its own fixed input, so the picture does not depend on the current input.
function EdgeScene({ edge, beat }) {
  const run = buildTrace(edge.input);
  const counts = run.frames.at(-1).snapshot.counts;
  return <>
    <p>{beat.narration}</p>
    <p>Input: arr = [{edge.input.arr.join(', ')}], k = {edge.input.k}. Each value shows its remainder after the arrow.</p>
    <EdgeValues arr={edge.input.arr} k={edge.input.k} />
    <ClassRow counts={counts} />
    <p role="status">Answer: {String(run.result)}</p>
  </>;
}

function EdgeValues({ arr, k }) {
  return <div className="guided-learning__pieces">
    {arr.map((value, i) => <span key={i} className="guided-learning__piece">
      {value} → {mod(value, k)}
    </span>)}
  </div>;
}

function ValueRemainders({ arr, k, active }) {
  return <div className="guided-learning__pieces">
    {arr.map((value, i) => <span key={i} className="guided-learning__piece" data-active={i === active || undefined}>
      {value} → {mod(value, k)}
    </span>)}
  </div>;
}

function countsOf(arr, k) {
  const counts = Array(k).fill(0);
  for (const v of arr) counts[mod(v, k)] += 1;
  return counts;
}

// The first pair of positions whose sum is divisible by k, if any.
function findPair(arr, k) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (mod(arr[i] + arr[j], k) === 0) return [i, j];
    }
  }
  return null;
}

// Number of perfect matchings on n positions, (n - 1)!!.
function pairings(n) {
  let total = 1;
  for (let m = n - 1; m > 1; m -= 2) total *= m;
  return total;
}

function InputOutput({ run, beat }) {
  return <>
    <p>{beat.narration}</p>
    <ValueCells arr={run.input.arr} k={run.input.k} label="Input array" />
    <p>Current input: arr = [{run.input.arr.join(', ')}], k = {run.input.k}.</p>
  </>;
}

function ResultScene({ run, beat }) {
  const checks = run.frames.filter(frame => frame.phase === 'check');
  return <>
    <p>{beat.narration}</p>
    <ol aria-label="Checks in order">
      {checks.map((frame, i) => <li key={i} data-ok={frame.snapshot.ok}>
        {frame.message} <strong>{frame.snapshot.ok ? 'Passes.' : 'Fails.'}</strong>
      </li>)}
    </ol>
    <p role="status">For this input the answer is {String(run.result)}.</p>
  </>;
}

function RemainderIdea({ run, beat }) {
  const { arr, k } = run.input;
  const pair = findPair(arr, k);
  return <>
    <p>{beat.narration}</p>
    <ValueCells arr={arr} k={k} hot={pair ?? []} label="Values with remainders" />
    {pair
      ? <p>Values {arr[pair[0]]} and {arr[pair[1]]} sum to {arr[pair[0]] + arr[pair[1]]}, which is a multiple of {k}.</p>
      : <p>No two values in this input sum to a multiple of {k}.</p>}
  </>;
}

function PartnerIdea({ run, beat }) {
  const { arr, k } = run.input;
  return <>
    <p>{beat.narration}</p>
    <PartnerTable k={k} hot={[mod(arr[0], k), mod(k - mod(arr[0], k), k)]} />
    <p>Class {mod(arr[0], k)} is paired with class {mod(k - mod(arr[0], k), k)} for the first value {arr[0]}.</p>
  </>;
}

function OnlyCounts({ run, beat }) {
  const { arr, k } = run.input;
  const v = arr[0];
  const alt = v + k <= 1000 ? v + k : v - k;
  const swapped = [alt, ...arr.slice(1)];
  const same = countsOf(arr, k).every((c, r) => c === countsOf(swapped, k)[r]);
  return <>
    <p>{beat.narration}</p>
    <ValueCells arr={arr} k={k} hot={[0]} label="Original values" />
    <ValueCells arr={swapped} k={k} hot={[0]} label="Swapped values" />
    <p>Replacing {v} with {alt} keeps remainder {mod(v, k)}, and the class counts {same ? 'are unchanged' : 'differ'}.</p>
    <ClassRow counts={countsOf(arr, k)} />
  </>;
}

function SelfPartner({ run, beat }) {
  const { arr, k } = run.input;
  const counts = countsOf(arr, k);
  const marks = {};
  for (let r = 0; r < k; r++) if ((k - r) % k === r) marks[r] = 'partners with itself';
  return <>
    <p>{beat.narration}</p>
    <ClassStrip k={k} counts={counts} marks={marks} label="Self-partner classes" />
    <p>Self-partner classes hold {Object.keys(marks).map(r => counts[r]).join(' and ')} values, and each needs an even count.</p>
  </>;
}

function BruteForce({ run, beat }) {
  const { arr, k } = run.input;
  const n = arr.length;
  const groups = Array.from({ length: n / 2 }, (_, g) => [2 * g, 2 * g + 1]);
  return <>
    <p>{beat.narration}</p>
    <div aria-label="One pairing of the positions" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
      {groups.map(([a, b]) => <div key={a} data-pair={a} style={chip(false, { minWidth: 90 })}>
        <div>{arr[a]} + {arr[b]}</div>
        <small>sum mod {k} = {mod(arr[a] + arr[b], k)}</small>
      </div>)}
    </div>
    <p>For n = {n} there are {pairings(n)} pairings in total, so each one is checked separately.</p>
  </>;
}

function BitmaskSearch({ run, beat }) {
  const n = run.input.arr.length;
  const bits = (mask) => Array.from({ length: n }, (_, i) => (mask >> i) & 1);
  const rows = [
    { label: 'Start: no positions used', mask: 0 },
    { label: 'Pair positions 0 and 1', mask: 0b11 },
  ];
  return <>
    <p>{beat.narration}</p>
    {rows.map(row => <div key={row.label} aria-label={row.label} style={{ display: 'flex', gap: 4, margin: '6px 0', alignItems: 'center' }}>
      <span style={{ minWidth: 200 }}>{row.label} (mask {row.mask})</span>
      {bits(row.mask).map((bit, i) => <span key={i} data-bit={bit} style={chip(bit === 1)}>{bit}</span>)}
    </div>)}
    <p>With n = {n} positions there are up to {2 ** n} masks, one for each subset of used positions.</p>
  </>;
}

function GreedyMatching({ run, beat }) {
  const { arr, k } = run.input;
  const waiting = Array(k).fill(0);
  const rows = arr.map(value => {
    const r = mod(value, k);
    const s = mod(k - r, k);
    if (waiting[s] > 0) {
      waiting[s] -= 1;
      return { value, r, s, action: `pairs with a waiting value in class ${s}`, matched: true };
    }
    waiting[r] += 1;
    return { value, r, s, action: `waits in class ${r}`, matched: false };
  });
  return <>
    <p>{beat.narration}</p>
    <table className="guided-table" aria-label="Greedy matching walk">
      <thead><tr><th>Value</th><th>Remainder</th><th>Partner remainder</th><th>Action</th></tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i} data-matched={row.matched || undefined}>
        <td>{row.value}</td><td>{row.r}</td><td>{row.s}</td><td>{row.action}</td>
      </tr>)}</tbody>
    </table>
    <ClassRow counts={waiting} />
    <p>Values still waiting at the end: {waiting.reduce((a, b) => a + b, 0)}.</p>
  </>;
}

function ChosenCounts({ run, beat }) {
  const { arr, k } = run.input;
  return <>
    <p>{beat.narration}</p>
    <ClassRow counts={countsOf(arr, k)} />
    <p>The array has {k} cells, and one pass reads the {arr.length} values once.</p>
  </>;
}

// Scenes that draw their own picture from the current run.
const VISUALS = {
  'input-output': InputOutput,
  'expected-result': ResultScene,
  'remainder-idea': RemainderIdea,
  'partner-idea': PartnerIdea,
  'only-counts-matter': OnlyCounts,
  'self-partner-idea': SelfPartner,
  'brute-force-pairings': BruteForce,
  'bitmask-search': BitmaskSearch,
  'greedy-matching': GreedyMatching,
  'chosen-counts': ChosenCounts,
};

function TextScene({ run, beat }) {
  return <>
    <p>{beat.narration}</p>
    {run && <ClassRow counts={run.frames.at(-1).snapshot.counts} />}
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES.find(c => c.id === scene.id);
  if (edge) return <EdgeScene edge={edge} beat={beat} />;
  const Visual = VISUALS[scene.id];
  if (Visual) return run ? <Visual run={run} beat={beat} /> : <p>{beat.narration}</p>;
  if (OPERATIONS[scene.id]) {
    const step = beat.step;
    const counts = step?.snapshot?.counts ?? run?.frames.at(-1).snapshot.counts ?? [];
    const highlight = [step?.snapshot?.remainder, step?.snapshot?.partner].filter(v => v !== null && v !== undefined);
    return <>
      <p>{beat.narration}</p>
      {run && step?.kind === 'count-value' && <ValueCells arr={run.input.arr} k={run.input.k} hot={[step.snapshot.index]} />}
      {run && step?.kind === 'count-value' && <ValueRemainders arr={run.input.arr} k={run.input.k} active={step.snapshot.index} />}
      {counts.length > 0 && <ClassRow counts={counts} highlight={highlight} />}
      {step?.kind === 'finish' && <p role="status">Result: {String(run?.result)}</p>}
    </>;
  }
  return <TextScene run={run} beat={beat} />;
}
