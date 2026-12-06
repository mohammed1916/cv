// Scenes for the guided story. Every picture is drawn from a run: the authored edge examples, the current input, or its trace frames.
import { edgeExamples, solveEdge } from './learningSteps';
import PointerRail from '../../components/shared/PointerRail';

export { getLearningSteps } from './learningSteps';

// Edge-case scene id -> the authored example it shows.
const EDGE_CHIP = {
  'edge-exact-target': 'exactTotal', 'edge-answer-above': 'aboveTarget', 'edge-answer-below': 'belowTarget', 'edge-all-negative': 'allNegative',
  'edge-repeated-values': 'repeatedAtLimit', 'edge-minimum-length': 'belowTarget', 'edge-equal-distance': 'equalDistance', 'edge-value-bounds': 'repeatedAtLimit',
};

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Highlight colours for the marked positions; 'soft' marks a searched range without a pointer.
const TONE = { primary: 'var(--primary)', info: 'var(--info, #2563eb)', warning: 'var(--warning, #d97706)', soft: 'var(--surface2)' };

// Every distinct sum the trace actually computed, in the order the run found them.
function calcSums(run) {
  return [...new Set(run.frames.filter(frame => frame.phase === 'calc').map(frame => frame.sum))];
}

// The sorted-index triple that holds the final closest sum. The last update frame set it; with no update the seed triple 0, 1, 2 stays.
function answerTriple(run) {
  const update = [...run.frames].reverse().find(frame => frame.phase === 'update');
  return update ? { i: update.i, l: update.l, r: update.r } : { i: 0, l: 1, r: 2 };
}

function Values({ nums, target }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Input values">
      {nums.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <small>target {target}</small>
  </div>;
}

// A row of values. marks maps a position to {tone, label}; unmarked positions show their index underneath.
function Cells({ values, marks = {}, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
    {values.map((value, index) => {
      const mark = marks[index];
      const hot = Boolean(mark) && mark.tone !== 'soft';
      return <div key={index} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <span style={{
          minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
          border: '1px solid var(--border)', fontWeight: mark ? 700 : 400,
          background: mark ? TONE[mark.tone] : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>{value}</span>
        <small>{mark?.label ?? index}</small>
      </div>;
    })}
  </div>;
}

// Sums on one line: a tick per sum the trace computed, the target as a marker and the closest sum below it.
function NumberLine({ sums, target, result }) {
  const all = [...sums, target, result];
  const lo = Math.min(...all);
  const span = Math.max(...all) - lo || 1;
  const at = value => `${((value - lo) / span) * 100}%`;
  return <div aria-label="Computed sums on a number line" style={{ position: 'relative', height: 56, margin: '12px 8px 24px' }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 28, height: 2, background: 'var(--border)' }} />
    {sums.map(value => <span key={value} style={{ position: 'absolute', left: at(value), top: 23, width: 4, height: 12, marginLeft: -2, background: 'var(--text)', opacity: 0.45 }} />)}
    <span style={{ position: 'absolute', left: at(target), top: 0, transform: 'translateX(-50%)', color: 'var(--primary)', fontWeight: 700 }}>target {target}</span>
    <span style={{ position: 'absolute', left: at(result), top: 38, transform: 'translateX(-50%)', fontWeight: 700 }}>closest {result}</span>
  </div>;
}

// The sorted values with the closest triple marked, its sum, and every computed sum on the line.
function Answer({ run }) {
  const sorted = run.frames[0].sorted;
  const { i, l, r } = answerTriple(run);
  const target = run.input.target;
  const sum = sorted[i] + sorted[l] + sorted[r];
  return <section aria-label="Closest triple">
    <Cells values={sorted} label="Sorted values with the closest triple"
      marks={{ [i]: { tone: 'primary', label: 'i' }, [l]: { tone: 'info', label: 'l' }, [r]: { tone: 'warning', label: 'r' } }} />
    <p>{`${sorted[i]} + ${sorted[l]} + ${sorted[r]} = ${sum}, distance ${Math.abs(sum - target)} from target ${target}.`}</p>
    <NumberLine sums={calcSums(run)} target={target} result={run.result} />
  </section>;
}

function EdgeCase({ name }) {
  const example = edgeExamples[name];
  const solved = solveEdge(name);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Values nums={example.nums} target={example.target} />
    <Answer run={solved} />
    <output aria-label="Answer for this example">{`Closest sum: ${solved.result}`}</output>
  </div>;
}

// The original order next to the sorted order the trace uses.
function SortedOrder({ run }) {
  return <div style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
    <small>Original order</small>
    <Cells values={run.input.nums} label="Original order" />
    <small>Sorted order</small>
    <Cells values={run.frames[0].sorted} label="Sorted order" />
  </div>;
}

// The first value i is fixed, and the pointers l and r cover the values after it.
function FixedValue({ run }) {
  const fix = run.frames.find(frame => frame.phase === 'fix_i' && frame.i === 1) ?? run.frames.find(frame => frame.phase === 'fix_i');
  const marks = {};
  for (let k = fix.i + 1; k <= fix.r; k++) marks[k] = { tone: 'soft' };
  marks[fix.i] = { tone: 'primary', label: 'i fixed' };
  marks[fix.l] = { tone: 'info', label: 'l' };
  marks[fix.r] = { tone: 'warning', label: 'r' };
  return <section aria-label="Fixed first value">
    <Cells values={run.frames[0].sorted} marks={marks} label="Sorted values with the first value fixed" />
    <p>{`Fixing index ${fix.i} leaves indices ${fix.l} to ${fix.r} for the two pointers.`}</p>
  </section>;
}

// The pointers at the sum that caused a move, read from the calc frame before the first move.
function MoveFrame({ run, phase }) {
  const move = run.frames.findIndex(frame => frame.phase === phase);
  if (move < 0) return <p>This move does not happen for the current input.</p>;
  const calc = [...run.frames.slice(0, move)].reverse().find(frame => frame.phase === 'calc');
  if (!calc) return null;
  return <section aria-label={phase === 'move_l' ? 'Left pointer moves' : 'Right pointer moves'}>
    <Cells values={calc.sorted} label="Pointers at the decisive sum"
      marks={{ [calc.i]: { tone: 'primary', label: 'i' }, [calc.l]: { tone: 'info', label: 'l' }, [calc.r]: { tone: 'warning', label: 'r' } }} />
    <p>{`Sum ${calc.sum} is ${calc.compare.op === '<' ? 'below' : 'at or above'} target ${calc.target}. ${calc.compare.verdict}`}</p>
  </section>;
}

// Every index triple, drawn as its three values. Only the first few are listed.
function TripleChips({ nums }) {
  const n = nums.length;
  const chips = [];
  for (let a = 0; a < n && chips.length < 8; a++) for (let b = a + 1; b < n && chips.length < 8; b++) for (let c = b + 1; c < n && chips.length < 8; c++) {
    chips.push([nums[a], nums[b], nums[c]]);
  }
  const total = (n * (n - 1) * (n - 2)) / 6;
  return <section aria-label="Triples">
    <p>{`For ${n} values there are ${total} triples. The first ones are:`}</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {chips.map((triple, index) => <span key={index} style={chip}>{`${triple[0]} + ${triple[1]} + ${triple[2]}`}</span>)}
      {total > chips.length && <span style={chip}>...</span>}
    </div>
  </section>;
}

// For each fixed first value, the number of pairs after it that a full pair scan must try.
function PairBars({ nums }) {
  const n = nums.length;
  const rows = [];
  for (let i = 0; i <= n - 3; i++) {
    const after = n - i - 1;
    rows.push({ i, pairs: (after * (after - 1)) / 2 });
  }
  const largest = rows[0]?.pairs || 1;
  return <section aria-label="Pairs scanned per fixed value">
    {rows.map(row => <div key={row.i} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 90px', gap: 8, alignItems: 'center', margin: '3px 0' }}>
      <small>{`i = ${row.i}`}</small>
      <div style={{ background: 'var(--surface2)', borderRadius: 4, height: 12 }}>
        <div style={{ width: `${(row.pairs / largest) * 100}%`, background: 'var(--primary)', borderRadius: 4, height: 12 }} />
      </div>
      <small>{`${row.pairs} pairs`}</small>
    </div>)}
  </section>;
}

// Bars comparing every triple with the sums the two-pointer trace actually computed.
function WorkBars({ run }) {
  const n = run.input.nums.length;
  const brute = (n * (n - 1) * (n - 2)) / 6;
  const scans = run.frames.filter(frame => frame.phase === 'calc').length;
  const largest = Math.max(brute, scans, 1);
  const bar = (label, count) => <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr 60px', gap: 8, alignItems: 'center', margin: '4px 0' }}>
    <small>{label}</small>
    <div style={{ background: 'var(--surface2)', borderRadius: 4, height: 14 }}>
      <div style={{ width: `${(count / largest) * 100}%`, background: 'var(--primary)', borderRadius: 4, height: 14 }} />
    </div>
    <small>{count}</small>
  </div>;
  return <section aria-label="Sums checked by each method">
    {bar('every triple', brute)}
    {bar('two-pointer sums', scans)}
  </section>;
}

// Trace beat for the implementation and walkthrough scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <PointerRail title="Sorted values" values={step.sorted}
      pointers={[
        ...(step.i !== null ? [{ id: 'i', label: 'i', index: step.i, tone: 'primary' }] : []),
        ...(step.l !== null ? [{ id: 'l', label: 'l', index: step.l, tone: 'info' }] : []),
        ...(step.r !== null ? [{ id: 'r', label: 'r', index: step.r, tone: 'warning' }] : []),
      ]} />
    <small>{step.sum !== null ? `sum ${step.sum} · ` : ''}closest {step.closest} · target {step.target}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of integers and a target. Output: the closest sum of three values.</p>
    <Values nums={run.input.nums} target={run.input.target} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the closest sum is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
    <Answer run={run} />
  </>;
  if (id === 'sum-rule') {
    const solved = solveEdge('exactTotal');
    return <>
      <p>A candidate is one triple of positions. Its distance is how far the sum is from the target.</p>
      <Values nums={edgeExamples.exactTotal.nums} target={edgeExamples.exactTotal.target} />
      <Answer run={solved} />
    </>;
  }
  if (EDGE_CHIP[id]) return <EdgeCase name={EDGE_CHIP[id]} />;
  if (id === 'sorted-order') return <SortedOrder run={run} />;
  if (id === 'fix-one-value') return <FixedValue run={run} />;
  if (id === 'pointer-direction') return <>
    <p>Below the target:</p>
    <MoveFrame run={run} phase="move_l" />
    <p>At or above the target:</p>
    <MoveFrame run={run} phase="move_r" />
  </>;
  if (id === 'every-triple') return <TripleChips nums={run.input.nums} />;
  if (id === 'every-pair-scan') return <PairBars nums={run.input.nums} />;
  if (id === 'sorted-two-pointer') return <WorkBars run={run} />;
  if (id === 'chosen-strategy') {
    const fixed = run.frames.filter(frame => frame.phase === 'fix_i').length;
    const sums = run.frames.filter(frame => frame.phase === 'calc').length;
    return <>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
        <span style={chip}>{`first values fixed: ${fixed}`}</span>
        <span style={chip}>{`sums checked: ${sums}`}</span>
      </div>
      <Answer run={run} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
