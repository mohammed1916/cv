import { definition } from './definition';
import { edgeExamples, scenes } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Runs an authored example and shows its answer, so the scene is checked against the same solver.
function ExampleRun({ example }) {
  const run = definition.build(example.hamsters);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>{JSON.stringify(example.hamsters)}</span>
    <output aria-label="Answer for this example">{`Answer: ${run.result}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'expected-answer') return <>
    <p>{scenes[id]}</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'edge-end') return <><p>{scenes[id]}</p><ExampleRun example={edgeExamples.end} /></>;
  if (id === 'edge-none') return <><p>{scenes[id]}</p><ExampleRun example={edgeExamples.none} /></>;
  if (id === 'edge-impossible') return <><p>{scenes[id]}</p><ExampleRun example={edgeExamples.impossible} /></>;
  if (id === 'edge-shared') return <><p>{scenes[id]}</p><ExampleRun example={edgeExamples.shared} /></>;
  if (beat?.step) return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{beat.step.message}</strong></p>
    <small>house {beat.step.house} · buckets {beat.step.buckets}</small>
  </div>;
  return <p>{beat?.narration ?? scenes[id] ?? ''}</p>;
}
