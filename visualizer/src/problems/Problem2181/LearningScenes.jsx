// Scenes for the guided story. Edge cases use authored examples; implementation scenes draw from the trace beat.
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an input list as chained nodes and its merged result.
function Example({ nodes, answer }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Input list">
      {nodes.map((value, i) => <span key={i} style={{ ...chip, borderColor: value === 0 ? 'var(--primary)' : 'var(--border)' }}>{value}</span>)}
    </div>
    <output aria-label="Merged result">{`Merged: [${answer.join(', ')}]`}</output>
  </div>;
}

// Trace beat for implementation scenes: the state after this step.
function StepState({ step }) {
  const { nodes = [], result = [], running = 0, index } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>node {index} · running sum {running}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Merged so far">
      {result.length ? result.map((sum, i) => <span key={i} style={chip}>{sum}</span>) : <em>empty so far</em>}
    </div>
    <small>{nodes.length} nodes in the list</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a list of values that starts and ends with zero. Output: one node per run, holding the run's sum.</p>
    <Example nodes={run.input.nodes} answer={run.result} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the merged list is:</p>
    <output aria-label="Expected answer">{`[${run.result.join(', ')}]`}</output>
  </>;
  if (id === 'merge-rule') return <>
    <p>Each run of values between zeros becomes one node holding the sum of that run.</p>
    <Example nodes={edgeExamples.mixed} answer={edgeAnswers.mixed} />
  </>;
  if (id in edgeExamples || id.startsWith('edge-')) {
    const key = { 'edge-single-node-run': 'single', 'edge-one-node-runs': 'equal', 'edge-sum-above-nine': 'nines', 'edge-run-order': 'mixed', 'edge-trailing-delimiter': 'trailing', 'edge-longest-list': 'longest', 'edge-no-empty-runs': 'single', 'edge-equal-sums': 'equal' }[id];
    if (key) return <>
      <p>{beat?.narration}</p>
      <Example nodes={edgeExamples[key]} answer={edgeAnswers[key]} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration}</p>;
}
