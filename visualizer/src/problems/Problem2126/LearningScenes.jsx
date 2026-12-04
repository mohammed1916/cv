// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_EXAMPLE = {
  'edge-smallest-too-heavy': 'tooHeavy',
  'edge-equal-mass': 'equal',
  'edge-single-asteroid': 'equal',
  'edge-gap-after-absorbs': 'gap',
  'edge-unsorted-input': 'unsorted',
  'edge-growing-chain': 'chain',
  'edge-largest-values': 'large',
};

// Shows an authored input, its sorted order and the answer the trace reaches for it.
function ExampleRun({ input }) {
  const trace = buildTrace(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>mass {input.mass}</span>
      {input.asteroids.map((size, index) => <span key={index} style={chip}>{size}</span>)}
    </div>
    <output aria-label="Answer for this example">{trace.result ? 'Every asteroid destroyed → true' : 'Blocked → false'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { mass, sorted = [], i = -1 } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Sorted asteroids">
      {sorted.map((size, index) => <span key={index} style={{ ...chip, border: index === i ? '2px solid var(--text)' : chip.border }}>{size}</span>)}
    </div>
    <small>planet mass {mass}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a planet mass and a list of asteroid sizes, given as a JSON object. Output: true when every asteroid can be destroyed, otherwise false.</p>
    {run?.input && <ExampleRun input={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'edge-empty-input') return <p role="note">An empty asteroid list is rejected by the input check. The answer needs at least one asteroid.</p>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleRun input={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'too-heavy') return <p role="status">This input has no blocking asteroid, so the too-heavy step does not run.</p>;
  return beat?.narration ? <p>{beat.narration}</p> : null;
}
