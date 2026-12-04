import { edgeExamples, edgeScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Bars({ milestones }) {
  const max = Math.max(...milestones);
  return <div aria-label="Milestones per project" style={{ display: 'grid', gap: 6, justifyItems: 'start' }}>
    {milestones.map((m, i) => <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <span style={{ width: 80 }}>Project {i}</span>
      <div style={{ height: 14, width: m * 14, borderRadius: 4, background: m === max ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
      <span style={chip}>{m}</span>
    </div>)}
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>total {step.total}{step.largest !== null ? ` · largest ${step.largest}` : ''}{step.rest !== null ? ` · rest ${step.rest}` : ''}</small>
    {step.result !== null && <output aria-label="Result">{`Weeks: ${step.result}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one list of 1 to 8 projects, each with 1 to 30 milestones. Output: the largest number of weeks.</p>
    <Bars milestones={run.input.milestones} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`Weeks: ${run.result}`}</output>
  </>;
  if (edgeScenes[id]) {
    const { example, answer } = edgeScenes[id];
    return <>
      <p>Example for this case:</p>
      <Bars milestones={edgeExamples[example]} />
      <output aria-label="Answer for this example">{`Maximum weeks: ${answer}`}</output>
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? ''}</p>;
}
