// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an authored example as a row of values with its answer computed by the trace.
function ExampleRow({ nums }) {
  const { result } = buildTrace({ nums });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example values">
      {nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Best splits: ${result.join(', ')}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Scores so far">
      {step.scores.map((score, i) => <span key={i} style={chip}>{i}: {score}</span>)}
    </div>
    <small>best {step.best} at {step.result.length ? step.result.join(', ') : 'none yet'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 40 values, each 0 or 1. Output: the split indices with the highest score.</p>
    <ExampleRow nums={edgeExamples.tieMiddle} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the best splits are:</p>
    <output aria-label="Expected answer">{run ? run.result.join(', ') : ''}</output>
  </>;
  if (EDGE_SCENES[id]) {
    const { example, text } = EDGE_SCENES[id];
    return <>
      <p>{text}</p>
      {example && <ExampleRow nums={edgeExamples[example]} />}
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
