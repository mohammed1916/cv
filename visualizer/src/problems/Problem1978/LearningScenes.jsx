// Scenes for the guided story. Edge cases use authored example rows; implementation scenes draw from trace frames.
import { edgeExamples, edgeSceneExample, departedManagerIds } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace', color: 'var(--text)' };

function RowTable({ rows, cols }) {
  return <table aria-label="Employee rows" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <thead><tr>{cols.map(c => <th key={c} style={cell}>{c}</th>)}</tr></thead>
    <tbody>{rows.map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} style={cell}>{String(v)}</td>)}</tr>)}</tbody>
  </table>;
}

const COLS = ['employee_id', 'name', 'manager_id', 'salary'];
const display = rows => rows.map(([id, name, manager, salary]) => [id, name, manager ?? 'NULL', salary]);

function ExampleAnswer({ rows }) {
  const answer = departedManagerIds(rows);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <RowTable rows={display(rows)} cols={COLS} />
    <output aria-label="Answer for this example">{`Answer: [${answer.join(', ')}]`}</output>
  </div>;
}

// Implementation beat: the rows and stage that this trace frame produced.
function FrameState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <RowTable rows={step.rows} cols={step.cols} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with an employees list. Each row is employee_id, name, manager_id or null, and salary.</p>
    {run && <RowTable rows={display(run.input.employees.map(e => [e.id, e.name, e.manager, e.salary]))} cols={COLS} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `[${run.result.join(', ')}]` : ''}</output>
  </>;
  if (edgeSceneExample[id]) return <>
    <p>Example rows for this rule:</p>
    <ExampleAnswer rows={edgeExamples[edgeSceneExample[id]]} />
  </>;
  if (id === 'edge-empty') return <p role="note">An empty employees list is rejected by the input check. The answer needs at least one row to check.</p>;
  if (beat?.step) return <FrameState step={beat.step} />;
  return null;
}
