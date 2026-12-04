// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeSceneExample } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Grade each answer for a given input, using the trace's grade frame.
function GradeTable({ input }) {
  const run = buildTrace(input);
  const grade = run.frames.find(frame => frame.phase === 'grade').snapshot;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>Expression <strong>{input.s}</strong>; correct value <strong>{grade.correct}</strong>; reachable in a wrong order: <strong>{grade.wrongOrder.join(', ') || 'none'}</strong>.</p>
    <table aria-label="Example answers and points" style={{ borderCollapse: 'collapse', color: 'var(--text)' }}>
      <tbody>{input.answers.map((a, i) => <tr key={i}>
        <td style={{ border: '1px solid var(--border)', padding: '2px 8px', fontFamily: 'monospace' }}>{a}</td>
        <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{`${grade.grade[i]} point${grade.grade[i] === 1 ? '' : 's'}`}</td>
      </tr>)}</tbody>
    </table>
    <output aria-label="Total for this example">{`Total points: ${run.result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this phase.
function PhaseState({ step }) {
  const { correct, wrongOrder = [], grade, points } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>correct value {correct}</small>
    <div aria-label="Values reachable in wrong orders" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {wrongOrder.length ? wrongOrder.map(v => <span key={v} style={chip}>{v}</span>) : <em>not computed yet</em>}
    </div>
    {grade && <output aria-label="Grades">{`Grades: ${grade.join(', ')}`}</output>}
    {points !== null && points !== undefined && <output aria-label="Points">{`Points: ${points}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Expression <strong>{run.input.s}</strong> with answers <span style={chip}>{run.input.answers.join(', ')}</span></p>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the total is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'grading-rule') return <GradeTable input={run.input} />;
  if (edgeSceneExample[id]) return <>
    <p>{beat?.narration ?? scene.title}</p>
    <GradeTable input={edgeExamples[edgeSceneExample[id]]} />
  </>;
  if (id === 'edge-invalid-input') return <p role="note">Inputs outside the rules are rejected by the parser before any step runs, so there is no grading to show.</p>;
  if (beat?.step) return <PhaseState step={beat.step} />;
  if (['precedence-idea', 'split-idea', 'reachable-set', 'enumerate-groupings', 'interval-dp', 'memo-recursion', 'chosen-strategy'].includes(id)) return <p>{`Expression ${run.input.s}: correct value ${run.frames[0].snapshot.correct}.`}</p>;
  return <p>{scene.title}</p>;
}
