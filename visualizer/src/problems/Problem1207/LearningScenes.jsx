// Scenes for the guided story. Each picture is drawn from the same run the walkthrough uses, or from the authored edge examples.
import { edgeExamples, tally } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chipFor = active => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6,
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'var(--primary)' : 'var(--surface2)',
  color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
});

const cellStyle = (active, marked) => ({
  minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: active ? '2px solid var(--text)' : (marked ? '2px dashed var(--text)' : '1px solid var(--border)'),
  background: active ? 'var(--primary)' : 'var(--surface)',
  color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
  fontWeight: active || marked ? 700 : 400,
});

// Rows arrive either as [value, count] pairs (from tally) or as {value, count} objects (from the trace snapshot).
const toRows = counts => counts.map(row => (Array.isArray(row) ? { value: row[0], count: row[1] } : row));

// The input array as cells. `at` highlights one position; `marked` values get a dashed outline.
function ValueCells({ values, at = -1, marked = [] }) {
  if (!values.length) return <em>no values</em>;
  return <div aria-label="Input values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
    {values.map((value, index) => <span key={index} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
      <span style={cellStyle(index === at, marked.includes(value))}>{value}</span>
      <small style={{ color: 'var(--text-dim)' }}>{index}</small>
    </span>)}
  </div>;
}

// One column per distinct value; the column height is its occurrence count.
function CountBars({ counts, active = null, marked = [] }) {
  const rows = toRows(counts);
  if (!rows.length) return <em>empty map</em>;
  const top = Math.max(1, ...rows.map(row => row.count));
  return <div aria-label="Occurrence counts" style={{ display: 'flex', gap: 8, alignItems: 'flex-end', justifyContent: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    {rows.map(row => {
      const hot = row.value === active;
      return <span key={String(row.value)} data-value={row.value} style={{ display: 'grid', justifyItems: 'center', gap: 2, width: 36 }}>
        <small>{row.count}×</small>
        <span aria-hidden="true" style={{
          display: 'block', width: 26, height: `${(row.count / top) * 80}px`, borderRadius: 4,
          background: hot ? 'var(--primary)' : 'var(--text-dim)',
          outline: marked.includes(row.value) ? '2px dashed var(--text)' : 'none', outlineOffset: 2,
        }} />
        <span style={{ fontFamily: 'monospace', fontWeight: hot ? 700 : 400 }}>{row.value}</span>
      </span>;
    })}
  </div>;
}

// The claimed-count set as chips: "count ← value that claimed it". The count being checked is highlighted.
function ClaimedSet({ claimed = [], count }) {
  return <div aria-label="Claimed counts" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {claimed.length ? claimed.map(row => <span key={row.count} style={chipFor(row.count === count)}>{row.count} ← {row.value}</span>) : <em>no counts claimed</em>}
  </div>;
}

// Cells plus bars for one array. The clashing pair (if any) is outlined in both views.
function Example({ values, at = -1, active = null, marked = [] }) {
  const { counts, clash } = tally(values);
  const outlined = clash ? [clash.first, clash.second, ...marked] : marked;
  return <div style={{ display: 'grid', justifyItems: 'center' }}>
    <ValueCells values={values} at={at} marked={active === null ? outlined : [...outlined, active]} />
    <CountBars counts={counts} active={active} marked={outlined} />
  </div>;
}

function Verdict({ values }) {
  const { clash, unique } = tally(values);
  return <output aria-label="Answer for this example">{unique ? 'Counts are unique → true' : `${clash.first} and ${clash.second} both occur ${clash.count} time(s) → false`}</output>;
}

// Pairwise view: every pair of distinct values, compared by count. Only the first eight values are drawn.
function PairGrid({ counts }) {
  const all = toRows(counts);
  const rows = all.slice(0, 8);
  return <div style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
    <table aria-label="Pairwise count comparison" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <thead><tr><th /> {rows.map(row => <th key={String(row.value)} style={{ padding: '2px 6px' }}>{row.value}</th>)}</tr></thead>
      <tbody>{rows.map(a => <tr key={String(a.value)}>
        <th style={{ padding: '2px 6px' }}>{a.value} ({a.count}×)</th>
        {rows.map(b => {
          const self = a.value === b.value;
          const same = !self && a.count === b.count;
          return <td key={String(b.value)} style={{
            padding: '2px 6px', textAlign: 'center', border: '1px solid var(--border)',
            background: same ? 'var(--primary)' : 'var(--surface)', color: same ? 'var(--on-primary, #fff)' : 'var(--text)',
          }}>{self ? '–' : (same ? 'same' : 'differ')}</td>;
        })}
      </tr>)}</tbody>
    </table>
    <small>Showing the first {rows.length} of {all.length} distinct values.</small>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, arr }) {
  const { counts = [], claimed = [], value, position, count, clash } = step.snapshot ?? {};
  const hasClash = clash !== undefined && clash !== null;
  const hasPosition = position !== undefined && position !== null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {hasPosition && <ValueCells values={arr} at={position} />}
    {value !== undefined && value !== null && <small>value {value}{hasPosition ? ` at position ${position}` : ''}{count !== undefined && count !== null ? ` · count ${count}` : ''}</small>}
    <CountBars counts={counts} active={value ?? null} marked={hasClash ? [clash, value] : []} />
    <ClaimedSet claimed={claimed} count={count} />
    {hasClash && <output aria-label="Clash">{`Count ${count} is already claimed by value ${clash}.`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const arr = run?.input?.arr ?? [];
  const { counts } = tally(arr);
  const finalClaims = run?.frames?.at(-1)?.snapshot?.claimed ?? [];
  const topValue = counts.length ? counts.reduce((best, row) => (row[1] > best[1] ? row : best))[0] : null;

  if (id === 'input-output') return <>
    <p>Input: an array of up to 40 integers between -1000 and 1000, given as JSON. Output: true or false.</p>
    <Example values={arr} />
    <Verdict values={arr} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
    <Example values={arr} />
  </>;
  if (id === 'occurrence-rule') return <>
    <p>Each distinct value gets one count. Repeated occurrences add to the same count.</p>
    <Example values={arr} active={topValue} />
  </>;
  if (id === 'clash-rule') return <>
    <p>Two values with the same count are a clash. Equal counts from one value alone are not a clash.</p>
    <Example values={edgeExamples.clash} />
    <Verdict values={edgeExamples.clash} />
  </>;
  if (id === 'edge-single-value') return <>
    <p>Example: the array has one value. Its count is the only count, so it is unique.</p>
    <Example values={edgeExamples.single} />
    <Verdict values={edgeExamples.single} />
  </>;
  if (id === 'edge-zero-negative') return <>
    <p>Example: zero and negative numbers are counted like any other value.</p>
    <Example values={edgeExamples.zeroNegative} />
    <Verdict values={edgeExamples.zeroNegative} />
  </>;
  if (id === 'edge-clash') return <>
    <p>Example: two values share a count, so the answer is false.</p>
    <Example values={edgeExamples.clash} />
    <Verdict values={edgeExamples.clash} />
  </>;
  if (id === 'edge-empty') return <>
    <p role="note">An empty array is rejected by the input check. The answer needs at least one value.</p>
    <ValueCells values={[]} />
  </>;
  if (id === 'two-passes') return <section aria-label="Two passes">
    <p><strong>Pass 1</strong> reads every position and builds the counts.</p>
    <ValueCells values={arr} />
    <p><strong>Pass 2</strong> compares only the finished counts.</p>
    <CountBars counts={counts} />
  </section>;
  if (id === 'claim-set') return <section aria-label="Claimed counts for this input">
    <p>Each count is claimed once. The set after the last claim holds:</p>
    <ClaimedSet claimed={finalClaims} />
  </section>;
  if (id === 'pairwise') return <>
    <p>Each pair of distinct values is compared by count.</p>
    <PairGrid counts={counts} />
  </>;
  if (id === 'count-set') {
    const claims = (run?.frames ?? []).filter(frame => frame.kind === 'claim');
    const pairs = (toRows(counts).length * (toRows(counts).length - 1)) / 2;
    return <section aria-label="Set after each claim">
      <p>Each check is one lookup. This input has {toRows(counts).length} distinct counts, so pairwise would need {pairs} comparisons.</p>
      <ol style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 6, justifyItems: 'center' }}>
        {claims.length ? claims.map((frame, index) => <li key={index}>
          <ClaimedSet claimed={frame.snapshot.claimed} count={frame.snapshot.count} />
        </li>) : <li><em>no claims</em></li>}
      </ol>
    </section>;
  }
  if (id === 'chosen-strategy') return <section aria-label="Chosen strategy for this input">
    <p>Pass 1 produces these counts:</p>
    <CountBars counts={counts} />
    <p>Pass 2 claims each count once:</p>
    <ClaimedSet claimed={finalClaims} />
  </section>;
  if (id === 'result') return <section aria-label="Result view">
    <output aria-label="Result">{`Answer: ${run?.result ? 'true' : 'false'}`}</output>
    <CountBars counts={counts} marked={tally(arr).clash ? [tally(arr).clash.first, tally(arr).clash.second] : []} />
    <ClaimedSet claimed={finalClaims} />
  </section>;
  if (beat?.step) return <StepState step={beat.step} arr={arr} />;
  if (id === 'clash-return') return <section aria-label="No clash in this input">
    <p role="status">This input has no clash, so the return false step does not run.</p>
    <CountBars counts={counts} />
    <ClaimedSet claimed={finalClaims} />
  </section>;
  return null;
}
