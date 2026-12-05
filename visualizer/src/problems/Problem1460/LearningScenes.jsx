import { buildTrace } from './algorithm';
import { EDGE_CASES, IMPLEMENTATION, SCENE_TEXT, getLearningSteps } from './learningSteps';

export { getLearningSteps };

// Every picture is drawn from the same input and trace that the walkthrough uses,
// or from a small authored example where the scene is about a single move.
const CELL = { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' };
const HOT = { fontWeight: 700, background: 'var(--primary)', color: 'var(--on-primary, #fff)' };
const COLD = { background: 'var(--surface)', color: 'var(--text)' };
const NEGATIVE = '#b45309';
const sign = n => (n > 0 ? `+${n}` : String(n));
const countIn = (list, value) => list.filter(x => x === value).length;

// One array as a row of cells. `at` marks the cell being read, `span` shades a reversed range,
// and cells at or after `reached` are dimmed because they have not been read yet.
function ValueRow({ label, values, at = -1, reached = values.length, span = null }) {
  return <div role="group" aria-label={`${label} values`} style={{ margin: '6px 0' }}>
    <small>{label}</small>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {values.map((v, i) => <span key={i} style={{
        ...CELL,
        ...(i === at ? HOT : COLD),
        ...(span && i >= span.from && i <= span.to && i !== at ? { background: 'var(--surface2)' } : {}),
        opacity: i < reached ? 1 : 0.4,
      }}>{v}</span>)}
    </div>
  </div>;
}

// Balance per value as a bar on each side of a zero line: right means target has more copies, left means arr has more.
function BalanceBars({ entries, mismatch = null }) {
  if (!entries.length) return <small>no values yet</small>;
  const sorted = [...entries].sort((a, b) => a.value - b.value);
  const max = Math.max(1, ...entries.map(e => Math.abs(e.count)));
  return <div role="group" aria-label="Balance per value" style={{ display: 'grid', gap: 3, margin: '6px 0' }}>
    <small>Bar right of the line: target has more copies. Bar left: arr has more. Zero means equal counts.</small>
    {sorted.map(({ value, count }) => {
      const pct = (Math.abs(count) / max) * 50;
      const bad = mismatch?.value === value;
      return <div key={value} style={{ display: 'grid', gridTemplateColumns: '34px 1fr 44px', alignItems: 'center', gap: 6, background: bad ? 'var(--surface2)' : 'transparent', borderRadius: 4 }}>
        <span style={{ fontFamily: 'monospace', textAlign: 'right' }}>{value}</span>
        <div style={{ position: 'relative', height: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 4 }}>
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'var(--text)' }} />
          {count !== 0 && <div style={{ position: 'absolute', top: 2, bottom: 2, width: `${pct}%`, left: count > 0 ? '50%' : `${50 - pct}%`, background: count > 0 ? 'var(--primary)' : NEGATIVE, borderRadius: 2 }} />}
        </div>
        <span style={{ fontFamily: 'monospace' }}>{count === 0 ? '0' : sign(count)}</span>
      </div>;
    })}
  </div>;
}

// Edge scenes: both arrays, then the balances after both passes, and the answer from the same solver.
function TallyScene({ input, text }) {
  const { result, frames } = buildTrace(input);
  const compare = frames.find(frame => frame.phase === 'compare');
  return <>
    <p>{text}</p>
    <ValueRow label="target" values={input.target} />
    <ValueRow label="arr" values={input.arr} />
    <BalanceBars entries={compare.snapshot.entries} mismatch={compare.snapshot.mismatch} />
    <output aria-label="Edge result">Result: {String(result)}</output>
  </>;
}

// A reversal of length two swaps neighbours. The authored walk carries the 4 to the front in three such swaps.
const CARRY_DEMO = { start: [2, 1, 3, 4], swaps: [[2, 3], [1, 2], [0, 1]] };

function CarryDemo() {
  const steps = [];
  let current = [...CARRY_DEMO.start];
  steps.push({ values: current, span: null });
  for (const [a, b] of CARRY_DEMO.swaps) {
    current = current.map((v, i) => (i === a ? current[b] : i === b ? current[a] : v));
    steps.push({ values: current, span: { from: a, to: b } });
  }
  return <>
    {steps.map((step, index) => <ValueRow key={index} label={index === 0 ? 'start' : `after swap ${index}`} values={step.values} span={step.span} />)}
    <small>Each step swaps two neighbours, so the 4 moves one place left each time.</small>
  </>;
}

// Brute force tries every order of arr, so the number of orders is the factorial of the length.
function ArrangementCount() {
  const rows = [3, 4, 5, 6].map(n => ({ n, count: Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a * b, 1) }));
  return <div role="group" aria-label="Arrangement counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    {rows.map(({ n, count }) => <span key={n} style={{ ...CELL, ...COLD }}>{n} values: {count} orders</span>)}
  </div>;
}

// Pairwise counting repeats a full scan of both arrays for each distinct value of this input.
function PairwiseScan({ input }) {
  const values = [...new Set(input.target)];
  return <div role="group" aria-label="Pairwise scans" style={{ margin: '6px 0', fontFamily: 'monospace' }}>
    {values.map(value => <div key={value}>
      value {value}: scan target ({input.target.length} cells) finds {countIn(input.target, value)}; scan arr ({input.arr.length} cells) finds {countIn(input.arr, value)}
    </div>)}
  </div>;
}

// Sorting both arrays puts equal contents in the same order, so the two sorted rows can be compared cell by cell.
function SortCompare({ input }) {
  const targetSorted = [...input.target].sort((a, b) => a - b);
  const arrSorted = [...input.arr].sort((a, b) => a - b);
  const same = targetSorted.every((v, i) => v === arrSorted[i]);
  return <>
    <ValueRow label="target sorted" values={targetSorted} />
    <ValueRow label="arr sorted" values={arrSorted} />
    <output aria-label="Sorted comparison">{same ? 'Sorted lists match cell by cell.' : 'Sorted lists differ at some cell.'}</output>
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const text = beat?.narration ?? SCENE_TEXT[id] ?? scene.title;

  if (EDGE_CASES[id]) {
    return <TallyScene input={EDGE_CASES[id].input} text={text} />;
  }

  if (id === 'int-reversal-reason') {
    return <>
      <p>{text}</p>
      <CarryDemo />
    </>;
  }

  if (id === 'int-tally' || id === 'int-zero-check') {
    const compare = run?.frames?.find(frame => frame.phase === 'compare');
    return <>
      <p>{text}</p>
      {run?.input && <>
        <ValueRow label="target" values={run.input.target} />
        <ValueRow label="arr" values={run.input.arr} />
      </>}
      <BalanceBars entries={compare?.snapshot?.entries ?? []} mismatch={compare?.snapshot?.mismatch ?? null} />
    </>;
  }

  if (IMPLEMENTATION[id]) {
    const step = beat?.step;
    const snap = step?.snapshot ?? { entries: [], side: null, index: null, mismatch: null };
    const input = run?.input;
    const phase = step?.phase;
    const targetLength = input?.target.length ?? 0;
    const arrLength = input?.arr.length ?? 0;
    const targetReached = phase === 'start' ? 0 : snap.side === 'target' ? snap.index + 1 : targetLength;
    const arrReached = snap.side === 'arr' ? snap.index + 1 : (phase === 'compare' || phase === 'done') ? arrLength : 0;
    return <>
      <p role="status">{text}</p>
      {input && <>
        <ValueRow label="target" values={input.target} at={snap.side === 'target' ? snap.index : -1} reached={targetReached} />
        <ValueRow label="arr" values={input.arr} at={snap.side === 'arr' ? snap.index : -1} reached={arrReached} />
      </>}
      <BalanceBars entries={snap.entries} mismatch={snap.mismatch} />
    </>;
  }

  if (id === 'alt-brute-force') {
    return <>
      <p>{text}</p>
      <ArrangementCount />
    </>;
  }

  if (id === 'alt-pairwise-count') {
    return <>
      <p>{text}</p>
      {run?.input && <PairwiseScan input={run.input} />}
    </>;
  }

  if (id === 'alt-sort-compare') {
    return <>
      <p>{text}</p>
      {run?.input && <SortCompare input={run.input} />}
    </>;
  }

  if (id === 'sel-tally') {
    const compare = run?.frames?.find(frame => frame.phase === 'compare');
    return <>
      <p>{text}</p>
      <BalanceBars entries={compare?.snapshot?.entries ?? []} mismatch={compare?.snapshot?.mismatch ?? null} />
    </>;
  }

  if (id === 'problem-question') {
    return <>
      <p>{text}</p>
      {run?.input && <>
        <ValueRow label="target" values={run.input.target} />
        <ValueRow label="arr" values={run.input.arr} />
      </>}
    </>;
  }

  if (id === 'problem-answer') {
    return <>
      <p>{text}</p>
      {typeof run?.result === 'boolean' && <output aria-label="Answer">Result for this input: {String(run.result)}</output>}
    </>;
  }

  return <p>{text}</p>;
}
