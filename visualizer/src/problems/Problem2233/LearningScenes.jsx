// Scenes for the guided story. Trace scenes draw from the frame beat; text scenes show their authored example.
import { edgeExamples, getLearningSteps } from './learningSteps.js';
import { buildTrace } from './algorithm.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const active = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

function Values({ values, at = -1, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {values.map((value, i) => <span key={i} style={i === at ? active : chip}>{value}</span>)}
  </div>;
}

// Trace beat: the heap after this operation, with the touched index highlighted.
function StepState({ step, left }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Values values={step.heap} at={step.at} label="Values after this step" />
    <small>{`${left} increment${left === 1 ? '' : 's'} left`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} left={beat.step.left} />;
  if (id.startsWith('trace-')) return <p role="status">This input does not need this step, so the scene only marks its place in the method.</p>;
  if (id === 'problem-input-output') return <>
    <p>Input: values and k. Output: one product modulo 1000000007.</p>
    <Values values={run.input.nums} label="Input values" />
  </>;
  if (id === 'problem-expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'requirement-exact-k') return <>
    <p>Every increment is one unit on one value, and exactly k units are spent.</p>
    <output aria-label="Increments">{`k = ${run.input.k}`}</output>
  </>;
  if (id.startsWith('edge-')) {
    const EDGE_KEY = {
      'edge-zero-factor': 'zeroFactor', 'edge-no-increments': 'noIncrements', 'edge-singleton': 'singleton',
      'edge-all-equal': 'equalValues', 'edge-smallest-tie': 'smallestTie', 'edge-unsorted-input': 'unsortedLarge',
      'edge-modulus': 'unsortedLarge', 'edge-large-k': 'unsortedLarge',
    };
    const example = edgeExamples[EDGE_KEY[id]];
    const trace = buildTrace(example);
    return <>
      <p>Example: start from the sorted values, then apply the increments.</p>
      <Values values={trace.frames[0].heap} label="Sorted start" />
      <Values values={trace.frames[trace.frames.length - 1].heap} label="Final values" />
      <output aria-label="Product">{`Product: ${trace.result}`}</output>
    </>;
  }
  if (id === 'intuition-sorted-front' || id === 'intuition-sift' || id === 'intuition-product-gain') return <p>{getLearningSteps({ scene, run })[0].narration}</p>;
  if (id.startsWith('alt-') || id === 'selection-chosen-strategy') return <p>{getLearningSteps({ scene, run })[0].narration}</p>;
  return null;
}
