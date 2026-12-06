// Scenes for the guided story. Each picture is drawn from the run frames (snapshot fields) or from an authored input.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const PLACE_NAMES = ['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands'];

const box = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 34, height: 34, padding: '0 6px', boxSizing: 'border-box', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)', fontFamily: 'monospace' };
const faded = { ...box, background: 'transparent', borderStyle: 'dashed' };
const lit = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 };
const caption = { fontSize: 11, fontFamily: 'monospace', textAlign: 'center' };
const chipRow = { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' };
const cellData = { border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center' };
const cellHead = { ...cellData, fontWeight: 700 };

// One digit slot. Highlighted when it is the active column; outlined when a pointer sits on it.
function Cell({ value, active = false, pointer = false, dim = false }) {
  return <span style={{ ...(dim ? faded : box), ...(active ? lit : null), outline: pointer ? '2px solid var(--primary)' : 'none', outlineOffset: 2 }}>{value ?? ''}</span>;
}

// Both digit lists stacked by column, with the result and any carry shown in the same column.
// Column 0 is the ones column. A short list shows dashed zeros, because a missing digit counts as zero.
function Grid({ l1, l2, res = [], col = null, ptr1 = null, ptr2 = null, carryIn = null, carryOut = null }) {
  const width = Math.max(l1.length, l2.length, res.length, col === null ? 0 : col + 1, 1);
  const indexes = Array.from({ length: width }, (_, i) => i);
  const longest = Math.max(l1.length, l2.length);
  const rowCells = (key, label, cellFor) => [
    <span key={`${key}-label`} style={{ textAlign: 'right', fontWeight: 600, paddingRight: 6 }}>{label}</span>,
    ...indexes.map(i => <span key={`${key}-${i}`} style={{ display: 'flex', justifyContent: 'center' }}>{cellFor(i)}</span>),
  ];
  const digitCell = (list, ptr) => i => i < list.length
    ? <Cell value={list[i]} active={i === col} pointer={i === ptr} />
    : i < longest ? <Cell value="0" dim active={i === col} /> : null;
  return <div aria-label="Column grid" style={{ display: 'grid', gridTemplateColumns: `minmax(76px, auto) repeat(${width}, 36px)`, gap: 4, alignItems: 'center', justifyItems: 'center', maxWidth: '100%', overflowX: 'auto' }}>
    {rowCells('head', 'column', i => <span style={caption}>{i}</span>)}
    {carryIn !== null && col !== null && rowCells('cin', 'carry in', i => i === col ? <Cell value={carryIn} /> : null)}
    {rowCells('l1', 'l1', digitCell(l1, ptr1))}
    {rowCells('l2', 'l2', digitCell(l2, ptr2))}
    {carryOut !== null && col !== null && rowCells('cout', 'carry out', i => i === col ? <Cell value={carryOut} /> : null)}
    {rowCells('res', 'result', i => i < res.length ? <Cell value={res[i]} active={i === col} /> : null)}
  </div>;
}

// One list as a single row, optionally labelled with its place value (ones, tens, ...).
function DigitRow({ label, digits, active = -1, places = false }) {
  return <div style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
    <strong style={{ minWidth: 60, textAlign: 'right' }}>{label}</strong>
    {digits.length === 0 && <em>empty</em>}
    {digits.map((digit, i) => <span key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
      {places && <span style={caption}>{PLACE_NAMES[i] ?? `10^${i}`}</span>}
      <Cell value={digit} active={i === active} />
    </span>)}
  </div>;
}

// A labelled value, used for the numbers read, added and split in one step.
function Chip({ label, value, emphasised = false, note = null }) {
  return <span style={{ display: 'inline-grid', justifyItems: 'center', gap: 2 }}>
    <span style={caption}>{label}</span>
    <span style={{ ...box, ...(emphasised ? lit : null) }}>{value}</span>
    {note && <span style={caption}>{note}</span>}
  </span>;
}

// A column sum drawn as units: each full group of ten is one carry, the rest is the digit kept.
function SumSplit({ sum }) {
  const tens = Math.floor(sum / 10);
  const units = sum % 10;
  const dots = (count, color, border) => <span style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 8px)', gap: 3, padding: 6, minWidth: 30, border, borderRadius: 6, boxSizing: 'content-box' }}>
    {Array.from({ length: count }, (_, k) => <i key={k} style={{ width: 8, height: 8, borderRadius: 2, background: color }} />)}
  </span>;
  return <figure aria-label={`Sum ${sum} split into carry and digit`} style={{ margin: 0, display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={chipRow}>
      {Array.from({ length: tens }, (_, group) => <span key={group}>{dots(10, 'var(--primary)', '1px dashed var(--primary)')}</span>)}
      {dots(units, 'var(--text)', '1px solid var(--border)')}
    </div>
    <figcaption>{`${sum} = ${tens} group of ten (carry ${tens}) and ${units} left over (digit ${units})`}</figcaption>
  </figure>;
}

// Worked example: the columns, the table of column values, and the result, all from the same trace the visualizer runs.
function ColumnTable({ example }) {
  const { frames, result } = buildTrace(example);
  const columns = frames.filter(frame => frame.phase === 'carry').map(frame => frame.snapshot);
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <Grid l1={example.l1} l2={example.l2} res={result} />
    <table aria-label="Column by column" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 13 }}>
      <thead><tr>{['column', 'l1', 'l2', 'carry in', 'sum', 'digit', 'carry out'].map(head => <th key={head} style={cellHead}>{head}</th>)}</tr></thead>
      <tbody>{columns.map((s, i) => <tr key={i}>{[i, s.v1, s.v2, s.prevCarry, s.sum, s.val, s.carry].map((value, k) => <td key={k} style={cellData}>{value}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

// Two columns from the carry chain: the first column makes a carry, and the second column receives it.
function CarryHandOff() {
  const { l1, l2 } = edgeExamples.carryChain;
  const carries = buildTrace(edgeExamples.carryChain).frames.filter(frame => frame.phase === 'carry').map(frame => frame.snapshot);
  const [first, second] = carries;
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <Grid l1={l1} l2={l2} col={0} carryOut={first.carry} />
    <Grid l1={l1} l2={l2} res={[first.val]} col={1} carryIn={second.prevCarry} carryOut={second.carry} />
  </div>;
}

// The current trace beat: pointers, the active column, the carry, and the one operation of this phase.
function TraceState({ run, beat }) {
  const { step } = beat;
  const { phase, snapshot: snap } = step;
  const { l1, l2 } = run.input;
  const col = phase === 'init' || phase === 'check_loop' || phase === 'done' ? null
    : phase === 'append' || phase === 'advance' ? snap.res.length - 1 : snap.res.length;
  const carrying = phase === 'carry' || phase === 'append' || phase === 'advance';
  const incoming = carrying ? snap.prevCarry : snap.carry;
  return <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
    <Grid l1={l1} l2={l2} res={snap.res} col={col} ptr1={snap.ptr1} ptr2={snap.ptr2}
      carryIn={col === null ? null : incoming} carryOut={carrying ? snap.carry : null} />
    {phase === 'check_loop' && <div style={chipRow}>
      <Chip label={'i < len(l1)'} value={String(snap.ptr1 < l1.length)} emphasised={snap.ptr1 < l1.length} />
      <Chip label={'j < len(l2)'} value={String(snap.ptr2 < l2.length)} emphasised={snap.ptr2 < l2.length} />
      <Chip label={'carry > 0'} value={String(snap.carry > 0)} emphasised={snap.carry > 0} />
    </div>}
    {phase === 'get_vals' && <div style={chipRow}>
      <Chip label={`l1 at ${snap.ptr1}`} value={snap.v1} note={snap.ptr1 >= l1.length ? 'list used up, 0' : null} />
      <Chip label={`l2 at ${snap.ptr2}`} value={snap.v2} note={snap.ptr2 >= l2.length ? 'list used up, 0' : null} />
    </div>}
    {phase === 'sum' && <div style={chipRow}>
      <Chip label="v1" value={snap.v1} /><span>+</span>
      <Chip label="v2" value={snap.v2} /><span>+</span>
      <Chip label="carry" value={incoming} /><span>=</span>
      <Chip label="sum" value={snap.sum} emphasised />
    </div>}
    {phase === 'carry' && <SumSplit sum={snap.sum} />}
    {phase === 'append' && <div style={chipRow}>
      <Chip label="digit appended" value={snap.val} emphasised note={`result position ${snap.res.length - 1}`} />
    </div>}
    {phase === 'advance' && <div style={chipRow}>
      <Chip label="l1 pointer" value={snap.ptr1} note={snap.ptr1 < l1.length ? 'still has digits' : 'used up, stays here'} />
      <Chip label="l2 pointer" value={snap.ptr2} note={snap.ptr2 < l2.length ? 'still has digits' : 'used up, stays here'} />
    </div>}
    {phase === 'done' && <span style={caption}>The result row is the answer, read left to right, least significant digit first.</span>}
  </div>;
}

// Number-as-whole-value alternative: the lists become numbers, are added, and become digits again.
function NumberForm() {
  const { l1, l2 } = edgeExamples.unequal;
  const asNumber = list => [...list].reverse().join('');
  const total = (BigInt(asNumber(l1)) + BigInt(asNumber(l2))).toString();
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <DigitRow label="l1" digits={l1} />
    <DigitRow label="l2" digits={l2} />
    <div style={chipRow}>
      <Chip label="l1 as a number" value={asNumber(l1)} />
      <span>+</span>
      <Chip label="l2 as a number" value={asNumber(l2)} />
      <span>=</span>
      <Chip label="sum" value={total} emphasised />
    </div>
    <DigitRow label="back to digits" digits={[...total].reverse().map(Number)} />
  </div>;
}

// Padding alternative: the shorter list gets real zeros, then the same column rule runs everywhere.
function PaddedForm() {
  const { l1, l2 } = edgeExamples.unequal;
  const width = Math.max(l1.length, l2.length);
  const pad = list => [...list, ...Array(width - list.length).fill(0)];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Grid l1={pad(l1)} l2={pad(l2)} />
    <span style={caption}>The padded zero is a real digit, so one loop handles every column.</span>
  </div>;
}

// Recursive alternative: each call takes the first digits of both lists and the carry, then recurses on the rest.
function TailCalls() {
  const calls = [];
  let a = edgeExamples.unequal.l1;
  let b = edgeExamples.unequal.l2;
  let carry = 0;
  while (a.length || b.length || carry) {
    const v1 = a[0] ?? 0;
    const v2 = b[0] ?? 0;
    const sum = v1 + v2 + carry;
    calls.push({ v1, v2, carry, sum, restA: a.slice(1), restB: b.slice(1) });
    carry = Math.floor(sum / 10);
    a = a.slice(1);
    b = b.slice(1);
  }
  return <ol style={{ display: 'grid', gap: 10, justifyItems: 'center', listStyle: 'none', padding: 0 }}>
    {calls.map((call, i) => <li key={i} style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
      <strong>{`call ${i + 1}`}</strong>
      <div style={chipRow}>
        <Chip label="v1" value={call.v1} /><Chip label="v2" value={call.v2} /><Chip label="carry" value={call.carry} />
        <Chip label="sum" value={call.sum} emphasised />
      </div>
      <DigitRow label="rest of l1" digits={call.restA} />
      <DigitRow label="rest of l2" digits={call.restB} />
    </li>)}
  </ol>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step && run) return <TraceState run={run} beat={beat} />;
  if (id === 'input-output') return run ? <Grid l1={run.input.l1} l2={run.input.l2} /> : null;
  if (id === 'expected-answer') return run ? <output aria-label="Expected answer"><DigitRow label="sum" digits={run.result} /></output> : null;
  if (id === 'digit-order-rule') return <DigitRow label="l1" digits={edgeExamples.unequal.l1} places />;
  if (id === 'edge-unequal-lengths') return <ColumnTable example={edgeExamples.unequal} />;
  if (id === 'edge-final-carry') return <ColumnTable example={edgeExamples.finalCarry} />;
  if (id === 'edge-carry-chain') return <ColumnTable example={edgeExamples.carryChain} />;
  if (id === 'edge-both-zero') return <ColumnTable example={edgeExamples.bothZero} />;
  if (id === 'edge-single-digit') return <ColumnTable example={edgeExamples.single} />;
  if (id === 'edge-leading-zeros') return <ColumnTable example={edgeExamples.leadingZeros} />;
  if (id === 'edge-empty-list') return <Grid l1={[]} l2={[4]} />;
  if (id === 'edge-digit-range') return <Grid l1={[10, 2]} l2={[1]} />;
  if (id === 'column-alignment') return <Grid l1={edgeExamples.unequal.l1} l2={edgeExamples.unequal.l2} col={edgeExamples.unequal.l2.length - 1} />;
  if (id === 'carry-hand-off') return <CarryHandOff />;
  if (id === 'digit-and-carry-split') return <SumSplit sum={13} />;
  if (id === 'convert-to-number') return <NumberForm />;
  if (id === 'pad-and-add') return <PaddedForm />;
  if (id === 'recursive-tails') return <TailCalls />;
  if (id === 'chosen-approach') return <ColumnTable example={edgeExamples.unequal} />;
  return null;
}
