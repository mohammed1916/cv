import { definition } from './definition';
import { altCode, edgeExamples, scenes } from './learningSteps';
import HamsterRowVisual from './HamsterRowVisual';

// Scene area only: each sentence lives in the lesson caption, so text scenes draw nothing here.
// Example scenes show the authored input and its answer from the same solver.
const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function ExampleRun({ example }) {
  const run = definition.build(example.hamsters);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>{JSON.stringify(example.hamsters)}</span>
    <output aria-label="Answer for this example">{`Answer: ${run.result}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>;
  if (id === 'edge-lone') return <ExampleRun example={edgeExamples.lone} />;
  if (id === 'edge-pair') return <ExampleRun example={edgeExamples.pair} />;
  if (id === 'edge-chain') return <ExampleRun example={edgeExamples.chain} />;
  if (altCode[id]) return <pre aria-label="Alternative solution" style={{ margin: 0, padding: 12, borderRadius: 8, background: 'var(--surface2)', fontSize: 13, overflowX: 'auto' }}>{altCode[id]}</pre>;
  if (id === 'edge-end') return <ExampleRun example={edgeExamples.end} />;
  if (id === 'edge-none') return <ExampleRun example={edgeExamples.none} />;
  if (id === 'edge-impossible') return <ExampleRun example={edgeExamples.impossible} />;
  if (id === 'edge-shared') return <ExampleRun example={edgeExamples.shared} />;
  if (beat?.step) return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <HamsterRowVisual step={beat.step} />
    {beat.step.phase === 'done' && beat.step.result !== undefined && <output aria-label="Expected answer">{`Answer: ${beat.step.result}`}</output>}
  </div>;
  return null;
}
