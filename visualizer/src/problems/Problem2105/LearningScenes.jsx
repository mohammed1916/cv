// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const active = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// The plants in a row, with the pointer marks from a trace frame when there is one.
function PlantRow({ plants, marks = {} }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Plants">
    {plants.map((value, index) => <span key={index} style={marks[index] ? active : chip}>
      {value}{marks[index] ? ` (${marks[index]})` : ''}
    </span>)}
  </div>;
}

// An authored example with its answer, computed by the same trace the visualizer runs.
function ExampleAnswer({ example }) {
  const result = buildTrace(example).result;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <PlantRow plants={example.plants} />
    <small>Alice can {example.capacityA}, Bob can {example.capacityB}</small>
    <output aria-label="Answer for this example">{`Refills: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the pointers, the water in each can and the refill count after this operation.
function StepState({ step }) {
  const { plants = [], l, r, a, b, count, marks = {} } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <PlantRow plants={plants} marks={marks} />
    <small aria-label="Pointers and water">{`Alice at ${l} with ${a} · Bob at ${r} with ${b} · refills ${count}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  const narration = beat?.narration ? <p>{beat.narration}</p> : null;
  const withExample = example => <>{narration}<ExampleAnswer example={example} /></>;
  if (id === 'input-output') return <>
    {narration}
    {run && <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <PlantRow plants={run.input.plants} />
      <small>Alice can {run.input.capacityA}, Bob can {run.input.capacityB}</small>
    </div>}
  </>;
  if (id === 'expected-answer') return <>
    {narration}
    {run && <output aria-label="Expected answer">{`Refills: ${run.result}`}</output>}
  </>;
  if (id === 'refill-rule') return withExample(edgeExamples.middleFuller);
  if (id === 'edge-single-plant') return withExample(edgeExamples.single);
  if (id === 'edge-exact-empty' || id === 'edge-even-length') return withExample(edgeExamples.exact);
  if (id === 'edge-middle-fuller') return withExample(edgeExamples.middleFuller);
  if (id === 'edge-odd-final-refill' || id === 'edge-capacity-equals-max') return withExample(edgeExamples.oddFinal);
  if (id === 'edge-tie-middle') return withExample(edgeExamples.tie);
  if (id === 'edge-both-refill') return withExample(edgeExamples.bothEnds);
  return narration ?? <p role="status">{scene.title}</p>;
}
