// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, answersFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Which authored example each scene shows.
const EXAMPLE_FOR = {
  'rule-second-greater': 'betweenSmaller',
  'edge-equal-values': 'equal',
  'edge-decreasing': 'decreasing',
  'edge-single-value': 'single',
  'edge-two-increasing': 'pair',
  'edge-one-greater': 'pair',
  'edge-repeated-greater': 'repeatedGreater',
  'edge-smaller-between': 'betweenSmaller',
  'edge-largest-value': 'decreasing',
};

function ExampleRow({ nums }) {
  const answers = answersFor(nums);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, index) => <span key={index} style={chip}>{value} → {answers[index]}</span>)}
    </div>
    <small style={{ color: 'var(--text-dim)' }}>value → second greater value, or -1</small>
  </div>;
}

// Trace beat for the implementation scenes: the stacks and answers after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="First stack" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <small>first stack</small>{step.first.length ? step.first.map((v, k) => <span key={k} style={chip}>{v}</span>) : <em>empty</em>}
    </div>
    <div aria-label="Second stack" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <small>second stack</small>{step.second.length ? step.second.map((v, k) => <span key={k} style={chip}>{v}</span>) : <em>empty</em>}
    </div>
    <output aria-label="Answers so far">{`answers ${step.ans.join(', ')}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an object with nums, 1 to 12 integers from 0 to 9. Output: one answer per index.</p>
    <ExampleRow nums={run.input.nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answers are:</p>
    <output aria-label="Expected answer">{run.result.join(', ')}</output>
  </>;
  if (EXAMPLE_FOR[id]) return <>
    <p>Authored example for this rule:</p>
    <ExampleRow nums={edgeExamples[EXAMPLE_FOR[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
