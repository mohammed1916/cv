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

const chip = (active, tone) => ({
  minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: active ? 700 : 400,
  background: active ? (tone ?? 'var(--primary)') : 'var(--surface)', color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// The employee_id set that the manager check reads. Highlighted IDs are the rows under discussion.
function IdSet({ ids, highlight = [] }) {
  return <figure aria-label="Employee ID set" style={{ margin: '4px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
      {ids.map(id => <span key={id} style={chip(highlight.includes(id))}>{id}</span>)}
    </div>
    <figcaption>Set of employee IDs ({ids.length}). A manager is present only if their ID is in this set.</figcaption>
  </figure>;
}

// One lookup per filtered row: the manager ID is searched in the set; a miss means the manager left.
function ManagerChecks({ checks }) {
  if (!checks.length) return <small>No row survives the salary and manager filters.</small>;
  return <table aria-label="Manager lookups" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <thead><tr>{['employee_id', 'manager_id', 'in set?', 'kept'].map(c => <th key={c} style={cell}>{c}</th>)}</tr></thead>
    <tbody>{checks.map(c => <tr key={c.id}>
      <td style={cell}>{c.id}</td>
      <td style={cell}>{c.manager}</td>
      <td style={cell}>{c.found ? 'yes' : 'no'}</td>
      <td style={{ ...cell, fontWeight: 700 }}>{c.found ? 'dropped' : 'kept'}</td>
    </tr>)}</tbody>
  </table>;
}

// Implementation beat: the rows and stage that this trace frame produced, plus the ID set when the frame has one.
function FrameState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <RowTable rows={step.rows} cols={step.cols} />
    {step.ids && step.phase === 'filter' && <IdSet ids={step.ids} highlight={step.filteredIds} />}
    {step.ids && step.phase === 'join' && <>
      <IdSet ids={step.ids} />
      <ManagerChecks checks={step.checks} />
    </>}
    {step.ids && step.phase === 'source' && <IdSet ids={step.ids} />}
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
