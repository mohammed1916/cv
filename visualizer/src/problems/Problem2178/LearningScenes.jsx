// Scenes for the guided story. Edge-case scenes show an authored example; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Which authored example each edge-case scene shows. The zero case is rejected by the input check, so it has none.
const EDGE_EXAMPLE = {
  'edge-odd-total': edgeExamples.odd,
  'edge-tiny-odd': 1,
  'edge-smallest-total': edgeExamples.smallest,
  'edge-single-part': edgeExamples.singlePart,
  'edge-exact-sum': edgeExamples.exactSum,
  'edge-remainder': edgeExamples.remainder,
  'edge-largest-total': edgeExamples.largest,
};

function PartsRow({ total, parts }) {
  const sum = parts.reduce((a, b) => a + b, 0);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>total {total}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {parts.length ? parts.map((value, i) => <span key={i} style={chip}>{value}</span>) : <em>no parts</em>}
    </div>
    <output aria-label="Answer for this example">{parts.length ? `${parts.length} part(s): ${parts.join(', ')}, sum ${sum}` : 'No split exists, so the answer is an empty list.'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const parts = step.parts ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.remaining !== undefined && <small>left over: {step.remaining}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Parts so far">
      {parts.length ? parts.map((value, i) => <span key={i} style={chip}>{value}</span>) : <em>no parts yet</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one positive integer total, at most 400. Output: the list of distinct positive even parts that sum to it.</p>
    <PartsRow total={run.input.finalSum} parts={run.result} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result.length ? run.result.join(', ') : 'an empty list'}</output>
  </>;
  if (id === 'even-parts-rule') return <>
    <p>Parts are even, positive and distinct, and they must sum exactly to the total.</p>
    <PartsRow total={12} parts={buildTrace({ finalSum: 12 }).result} />
  </>;
  if (EDGE_EXAMPLE[id] !== undefined) {
    const total = EDGE_EXAMPLE[id];
    return <PartsRow total={total} parts={buildTrace({ finalSum: total }).result} />;
  }
  if (id === 'edge-rejected-zero') return <p role="note">The input check rejects zero before any step runs, because the total must be positive.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}

