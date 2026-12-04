// Scene-to-frame mapping for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, splitGroups } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_FOR = {
  'edge-single-value': 'single',
  'edge-all-equal': 'allEqual',
  'edge-no-value-equal': 'noEqual',
  'edge-pivot-outside-range': 'pivotOutside',
  'edge-negative-pivot': 'negativePivot',
  'edge-order-kept': 'orderKept',
};

// The three groups for one input, with the joined answer.
function GroupRow({ nums, pivot }) {
  const { smaller, equal, larger, result } = splitGroups(nums, pivot);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>pivot {pivot}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {[['smaller', smaller], ['equal', equal], ['larger', larger]].map(([name, values]) =>
        <span key={name} style={chip}>{name}: {values.length ? values.join(', ') : 'none'}</span>)}
    </div>
    <output aria-label="Answer for this example">{result.join(', ')}</output>
  </div>;
}

// Trace beat for the implementation scenes: the groups after this operation.
function StepState({ step, pivot }) {
  const groups = [['smaller', step.smaller], ['equal', step.equal], ['larger', step.larger]];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.i >= 0 && <small>position {step.i} · pivot {pivot}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Groups so far">
      {groups.map(([name, values]) => <span key={name} style={chip}>{name}: {values.length ? values.join(', ') : 'none'}</span>)}
    </div>
    {step.output && <output aria-label="Result">{step.output.join(', ')}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} pivot={run?.input?.pivot} />;
  if (id === 'input-output' && run?.input) return <>
    <p>Input: nums {JSON.stringify(run.input.nums)} and pivot {run.input.pivot}.</p>
    <GroupRow nums={run.input.nums} pivot={run.input.pivot} />
  </>;
  if (id === 'expected-answer' && run) return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{run.result.join(', ')}</output>
  </>;
  if (id === 'pivot-rule' && run?.input) return <GroupRow nums={run.input.nums} pivot={run.input.pivot} />;
  if (EXAMPLE_FOR[id]) {
    const example = edgeExamples[EXAMPLE_FOR[id]];
    return <GroupRow nums={example.nums} pivot={example.pivot} />;
  }
  if (id === 'edge-input-limits') return <p role="note">Empty input is rejected, so every example has at least one value.</p>;
  return <p>{beat?.narration}</p>;
}
