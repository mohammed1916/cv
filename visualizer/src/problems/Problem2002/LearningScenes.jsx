// Scenes for the guided story. Edge scenes show their authored example; implementation scenes show the frame's split.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_EXAMPLE = {
  'edge-two-letters': edgeExamples.twoLetters,
  'edge-repeat-pair': edgeExamples.repeatPair,
  'edge-all-equal': edgeExamples.allEqual,
  'edge-non-contiguous': edgeExamples.nonContiguous,
  'edge-disjoint': edgeExamples.disjoint,
  'edge-distinct': edgeExamples.distinct,
};

export default function LearningScenes({ scene, beat }) {
  const step = beat?.step;
  if (step) {
    const { split, best } = step.snapshot ?? {};
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p><strong>{step.message}</strong></p>
      {split && <p aria-label="Split sides">Side A <span style={chip}>{split.left}</span> · Side B <span style={chip}>{split.right}</span></p>}
      <output aria-label="Best product so far">{`Best product so far: ${best}`}</output>
    </div>;
  }
  const example = EDGE_EXAMPLE[scene.id];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{beat?.narration}</p>
    {example && <output aria-label="Example for this edge case">{`"${example}" → ${buildTrace(example).result}`}</output>}
  </div>;
}
