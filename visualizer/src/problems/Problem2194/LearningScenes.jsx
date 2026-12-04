// Scenes for the guided story. Requirement and intuition scenes draw an authored range; trace scenes draw the run.
import { edgeExamples, cellsFor, cornersOf, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The sheet for one range: columns across, rows down. Cells in `added` are lit; `current` is outlined.
function RangeGrid({ range, added = [], current }) {
  const { c1, r1, c2, r2 } = cornersOf(range);
  const cols = [];
  for (let c = c1.charCodeAt(0); c <= c2.charCodeAt(0); c++) cols.push(String.fromCharCode(c));
  const rows = [];
  for (let r = r1; r <= r2; r++) rows.push(r);
  const lit = new Set(added);
  return <table aria-label={`Range ${range}`} style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <thead><tr><th /> {cols.map(c => <th key={c}>{c}</th>)}</tr></thead>
    <tbody>{rows.map(r => <tr key={r}>
      <th>{r}</th>
      {cols.map(c => {
        const cell = `${c}${r}`;
        return <td key={c} style={{ ...chip, background: lit.has(cell) ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : chip.background, outline: current === cell ? '2px solid var(--text)' : 'none' }}>{cell}</td>;
      })}
    </tr>)}</tbody>
  </table>;
}

// Trace beat for the implementation scenes: the state after this frame.
function StepState({ step, range }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <RangeGrid range={range} added={step.result ?? []} current={step.cell} />
    <small>Cells added so far: {(step.result ?? []).length}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const range = run?.input?.range ?? edgeExamples.block;
  if (id === 'input-output') return <>
    <p>Input: a range such as {range}. Output: every cell inside the rectangle, listed column by column.</p>
    <RangeGrid range={range} />
  </>;
  if (id === 'expected-answer') {
    const cells = run?.result ?? cellsFor(range);
    return <>
      <p>For this range, the answer is:</p>
      <output aria-label="Expected answer">{cells.join(', ')}</output>
    </>;
  }
  if (id === 'rule-column-major') return <>
    <p>Column A is listed before column B. Inside each column the rows go from top to bottom.</p>
    <RangeGrid range={edgeExamples.block} added={cellsFor(edgeExamples.block)} />
    <output aria-label="Expected answer">{cellsFor(edgeExamples.block).join(', ')}</output>
  </>;
  if (id === 'edge-reversed-corners') return <p role="note">The corners C3:A1 are rejected: the first corner must be above and to the left of the second.</p>;
  if (id === 'edge-bad-format') return <p role="note">Lowercase letters and two-digit rows such as A10 are rejected before the trace starts.</p>;
  if (EDGE_RANGE_SCENES[id]) {
    const example = edgeExamples[EDGE_RANGE_SCENES[id]];
    const cells = cellsFor(example);
    return <>
      <RangeGrid range={example} added={cells} />
      <output aria-label="Expected answer">{cells.join(', ')}</output>
    </>;
  }
  if (id === 'corners-decode') return <>
    <p>Positions 0 to 4 of the text are the first letter, the first digit, the colon, the second letter and the second digit.</p>
    <RangeGrid range={edgeExamples.block} />
  </>;
  if (id === 'two-loops') return <RangeGrid range={edgeExamples.row} added={cellsFor(edgeExamples.row)} />;
  if (id === 'column-order') return <>
    <RangeGrid range={edgeExamples.column} added={cellsFor(edgeExamples.column)} />
    <output aria-label="Expected answer">{cellsFor(edgeExamples.column).join(', ')}</output>
  </>;
  if (id === 'chosen-strategy') return <>
    <p>Nested loops: the column loop outside, the row loop inside.</p>
    <RangeGrid range={edgeExamples.block} added={cellsFor(edgeExamples.block)} />
  </>;
  if (beat?.step) return <StepState step={beat.step} range={range} />;
  if (id.startsWith('trace-')) return <p role="status">This step needs a run of the current range.</p>;
  if (id === 'grid-filter' || id === 'row-major-sort' || id === 'offset-fill') return <RangeGrid range={edgeExamples.block} added={cellsFor(edgeExamples.block)} />;
  return null;
}

// Requirement scenes that show one authored example range each.
const EDGE_RANGE_SCENES = {
  'edge-single-cell': 'single',
  'edge-one-row': 'row',
  'edge-one-column': 'column',
  'edge-full-width': 'fullWidth',
  'edge-last-row': 'lastRow',
  'edge-square': 'block',
};
