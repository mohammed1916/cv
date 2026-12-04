// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace frame.
import { edgeExamples, exampleRun } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cell = { padding: '2px 6px', border: '1px solid var(--border)', fontFamily: 'monospace' };

// Which authored example each non-trace scene displays.
const EXAMPLE_FOR = {
  'input-output': 'mixed',
  'expected-answer': 'mixed',
  'req-window-rule': 'exactDay',
  'req-same-user': 'oneSecondOver',
  'req-action-ignored': 'exactDay',
  'edge-exact-day': 'exactDay',
  'edge-one-second-over': 'oneSecondOver',
  'edge-no-requests': 'noRequests',
  'req-distinct-output': 'mixed',
  'req-sorted-output': 'mixed',
};

function RowsTable({ rows }) {
  return <table aria-label="Example requests" style={{ borderCollapse: 'collapse' }}>
    <tbody>{rows.map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} style={cell}>{String(v)}</td>)}</tr>)}</tbody>
  </table>;
}

function Answer({ rows }) {
  const { result } = exampleRun(rows);
  return <output aria-label="Answer for this example">{result.length ? `Qualifying users: ${result.join(', ')}` : 'No user qualifies'}</output>;
}

// Trace beat: the frame's own table, with its message.
function StepDetail({ step }) {
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>{step.message}</p>
    <table aria-label={`Rows for ${step.phase}`} style={{ borderCollapse: 'collapse' }}>
      <thead><tr>{step.cols.map(c => <th key={c} style={cell}>{c}</th>)}</tr></thead>
      <tbody>
        {step.rows.length === 0 && <tr><td colSpan={step.cols.length}><em>no rows</em></td></tr>}
        {step.rows.map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} style={cell}>{String(v)}</td>)}</tr>)}
      </tbody>
    </table>
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  if (beat?.step) return <StepDetail step={beat.step} />;
  if (scene.id === 'chosen-strategy') return <p>The chosen method is the self join. The rest of the page keeps the same trace.</p>;
  const key = EXAMPLE_FOR[scene.id];
  if (!key) return null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
    <RowsTable rows={edgeExamples[key]} />
    <Answer rows={edgeExamples[key]} />
  </div>;
}
