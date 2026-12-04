// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeExamples, bruteRangeSum } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an authored array and the sum of its subarray ranges.
function ExampleRow({ nums }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Sum of ranges: ${bruteRangeSum(nums)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the frame's own message and the marked boundaries.
function FrameState({ step }) {
  const marks = Object.entries(step.marks ?? {});
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small aria-label="Running subtotal">{`Subtotal so far: ${step.subtotal}`}</small>
    {marks.length > 0 && <small aria-label="Marked boundaries">{marks.map(([index, role]) => `${role} at ${index}`).join(' · ')}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of integers. Output: one number, the sum of ranges over every contiguous subarray.</p>
    {run && <ExampleRow nums={run.input.nums} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'span-rule') return <>
    <p>A subarray is any run of neighbours. Its range is its largest value minus its smallest value.</p>
    <ExampleRow nums={edgeExamples.ascending} />
  </>;
  if (id === 'edge-single-element') return <ExampleRow nums={edgeExamples.single} />;
  if (id === 'edge-equal-values') return <ExampleRow nums={edgeExamples.equal} />;
  if (id === 'edge-tied-extremes') return <ExampleRow nums={edgeExamples.tied} />;
  if (id === 'edge-strictly-descending') return <ExampleRow nums={edgeExamples.descending} />;
  if (id === 'edge-strictly-ascending') return <ExampleRow nums={edgeExamples.ascending} />;
  if (id === 'edge-mixed-signs' || id === 'edge-zero-and-negative') return <ExampleRow nums={edgeExamples.mixed} />;
  if (id === 'edge-input-bounds') return <p role="note">The input must hold 1 to 30 integers, each between -1000 and 1000. Anything outside that range is rejected before the trace starts.</p>;
  if (beat?.step) return <FrameState step={beat.step} />;
  return null;
}
