// Scenes for the guided story. Edge-case scenes show their own authored input; implementation scenes draw from the trace beat.
import { edgeExamples, judge } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Shows an input, its compressed sequence and the verdict for each interior plateau.
function Example({ nums }) {
  const { compact, positions, count } = judge(nums);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Input values">{nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>
    <small>compressed: {compact.join(', ')}</small>
    <output aria-label="Answer for this example">
      {positions.length ? positions.map(p => `${compact[p.at]} is a ${p.kind}`).join('; ') + '.' : 'No interior hill or valley.'} Count: {count}
    </output>
  </div>;
}

// Trace beat for implementation scenes: the state after this frame.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.compact && <div style={row} aria-label="Compressed values">{step.compact.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>}
    {step.triple && <small>neighbours {step.triple[0]}, {step.triple[1]}, {step.triple[2]}</small>}
    <small>count so far: {step.count}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of 3 to 14 integers from 0 to 9. Output: a count of hills and valleys.</p>
    {run && <Example nums={run.input.nums} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'hill-valley-rule') return <>
    <p>Equal neighbours form one plateau. Only a plateau with a strictly higher or strictly lower value on both sides counts.</p>
    <Example nums={[2, 2, 5, 5, 3]} />
  </>;
  if (id === 'edge-constant-plateau') return <Example nums={edgeExamples.constantPlateau} />;
  if (id === 'edge-monotone') return <Example nums={edgeExamples.monotone} />;
  if (id === 'edge-one-hill') return <Example nums={edgeExamples.oneHill} />;
  if (id === 'edge-one-valley') return <Example nums={edgeExamples.oneValley} />;
  if (id === 'edge-shortest-input') return <Example nums={edgeExamples.shortest} />;
  if (id === 'edge-extreme-values') return <Example nums={edgeExamples.zigzag} />;
  if (id === 'edge-ends-never-count') return <Example nums={edgeExamples.shortest} />;
  if (id === 'edge-equal-neighbours') return <Example nums={edgeExamples.oneValley} />;
  if (id === 'compress-runs' || id === 'neighbour-triple' || id === 'strict-comparison' || id === 'plateau-once') return <Example nums={edgeExamples.zigzag} />;
  if (id === 'raw-neighbours' || id === 'nearest-different' || id === 'compress-then-scan') return <Example nums={edgeExamples.oneValley} />;
  if (id === 'chosen-strategy') return <p role="status">Compress once, then scan the compressed sequence once.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'check') return <p role="status">This input has no interior plateau to check.</p>;
  return null;
}
