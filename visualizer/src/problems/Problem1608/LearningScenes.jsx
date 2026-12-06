// Scenes for the guided story. Edge-case scenes use their fixed examples; implementation scenes draw from the trace beat.
import { edgeExamples, scan } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = highlight => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: '1px solid var(--border)',
  background: highlight ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// The entries as chips; entries at least x are highlighted when a candidate is given.
function Entries({ nums, x }) {
  return <div aria-label="Entries" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {nums.map((value, i) => <span key={i} style={chip(x !== null && x !== undefined && value >= x)}>{value}</span>)}
  </div>;
}

// Columns scaled to the largest value, with a marker at the candidate x. Entries at least x are filled.
function Bars({ nums, x, count }) {
  const max = Math.max(1, ...nums);
  const height = 96;
  return <div aria-label="Bars" style={{ position: 'relative' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height, borderBottom: '1px solid var(--border)' }}>
      {nums.map((value, i) => {
        const hit = x !== null && x !== undefined && value >= x;
        return <div key={i} title={`value ${value}`} style={{
          flex: 1, maxWidth: 36, height: Math.max(4, Math.round((value / max) * height)),
          background: hit ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 4,
        }} />;
      })}
    </div>
    {x !== null && x !== undefined && <div aria-label="Candidate line" style={{
      position: 'absolute', left: 0, right: 0, bottom: Math.min(height, Math.round((x / max) * height)),
      borderTop: '2px dashed var(--text)', pointerEvents: 'none',
    }} />}
    <p>{x === null || x === undefined ? 'Bars show each value. Pick a candidate to compare.'
      : `Dashed line at x = ${x}. Filled bars are at least ${x}: ${count === null || count === undefined ? 'counting' : count}.`}</p>
  </div>;
}

// Candidate rows from 0 to n, with the count for each; the matching row is marked.
function ScanTable({ nums }) {
  const { rows, result } = scan(nums);
  return <table className="guided-table">
    <thead><tr><th>Candidate x</th><th>Entries at least x</th><th>Result</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.x}>
      <td>{row.x}</td><td>{row.count}</td><td>{row.match ? 'match' : 'miss'}</td>
    </tr>)}</tbody>
    <tfoot><tr><td colSpan={3}>{result === -1 ? 'No candidate matches, so the answer is -1.' : `Answer: ${result}`}</td></tr></tfoot>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const step = beat?.step;

  if (edgeExamples[id]) {
    const nums = edgeExamples[id];
    return <>
      <p>{beat?.narration}</p>
      <Entries nums={nums} />
      <ScanTable nums={nums} />
    </>;
  }

  if (step) {
    const { x, count } = step.snapshot;
    return <>
      <p role="status">{beat.narration}</p>
      <Entries nums={run.input} x={x} />
      <Bars nums={run.input} x={x} count={count} />
      <p>{x === null ? 'No candidate chosen yet.' : `Candidate x = ${x}.`}{count === null ? '' : ` Entries at least x: ${count}.`}</p>
      {count !== null && x !== null && <p>{`Compare: count ${count} ${count === x ? '=' : count > x ? '>' : '<'} x ${x}`}</p>}
    </>;
  }

  if (id === 'input-output' && run) return <>
    <p>{beat?.narration}</p>
    <Entries nums={run.input} />
  </>;

  return <p>{beat?.narration ?? scene.title}</p>;
}
