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
      <p>{x === null ? 'No candidate chosen yet.' : `Candidate x = ${x}.`}{count === null ? '' : ` Entries at least x: ${count}.`}</p>
    </>;
  }

  if (id === 'input-output' && run) return <>
    <p>{beat?.narration}</p>
    <Entries nums={run.input} />
  </>;

  return <p>{beat?.narration ?? scene.title}</p>;
}
