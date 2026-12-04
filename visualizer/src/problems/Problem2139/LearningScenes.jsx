// Scenes for the guided story. Edge-case scenes show an authored example; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, edgeScenePlan } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A worked example: the backward moves for one authored input and its answer.
function ExampleCard({ example }) {
  const trace = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>target {example.target}</span>
      <span style={chip}>doublings {example.maxDoubles}</span>
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Backward moves">
      {trace.frames.filter(frame => frame.rows.length > 0).slice(-1)[0]?.rows.map(row => <span key={row.move} style={chip}>{row.from} → {row.to}</span>) ?? <em>no backward moves</em>}
    </div>
    <output aria-label="Answer for this example">{`Answer: ${trace.result} moves`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>value {step.t}</span>
      <span style={chip}>doublings left {step.doubles}</span>
      <span style={chip}>moves {step.moves}</span>
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a target score and a limit on doublings. Output: the fewest moves that reach the target from one.</p>
    {run?.input && <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>target {run.input.target}</span><span style={chip}>doublings {run.input.maxDoubles}</span>
    </div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`${run?.result ?? 0} moves`}</output>
  </>;
  if (edgeScenePlan[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleCard example={edgeExamples[edgeScenePlan[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
