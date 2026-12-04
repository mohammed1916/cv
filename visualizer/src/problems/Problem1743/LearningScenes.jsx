// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeRun } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

function PairRow({ pairs }) {
  return <div style={row} aria-label="Adjacent pairs">
    {pairs.map(([a, b], i) => <span key={i} style={chip}>[{a}, {b}]</span>)}
  </div>;
}

function ChainRow({ values, label = 'Restored chain' }) {
  return <div style={row} aria-label={label}>
    {values.map((v, i) => <span key={i} style={chip}>{v}</span>)}
  </div>;
}

// Implementation beat: the chain walked so far after this trace step.
function StepState({ beat }) {
  const { step } = beat;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>phase: {step.phase}</small>
    <ChainRow values={step.out ?? []} label="Chain so far" />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState beat={beat} />;
  if (id === 'input-output') return <>
    <p>Input: adjacent pairs as JSON, from 1 to 12 pairs in this visualizer. Output: one array of distinct values.</p>
    <PairRow pairs={run ? run.input : []} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the restored array is:</p>
    <ChainRow values={run ? run.result : []} label="Expected answer" />
  </>;
  if (id.startsWith('edge-')) {
    const key = { 'edge-single-pair': 'single', 'edge-reversed-pair': 'reversed', 'edge-negative-zero': 'negZero', 'edge-out-of-order': 'outOfOrder', 'edge-extreme-values': 'extreme', 'edge-two-ends': 'twoEnds', 'edge-interior-neighbours': 'twoEnds' }[id];
    if (!key) return <p role="note">{beat?.narration}</p>;
    const example = edgeRun(key);
    return <>
      <p>{beat?.narration}</p>
      <PairRow pairs={example.input} />
      <ChainRow values={example.result} label="Restored for this example" />
    </>;
  }
  if (id === 'chosen-walk' || id.startsWith('alt-') || id.startsWith('idea-')) return <p>{beat?.narration}</p>;
  return beat?.narration ? <p>{beat.narration}</p> : null;
}
