// Scenes for the guided story. Edge cases use fixed examples; implementation scenes reuse the registered road view.
import RoadView from './RoadView';
import { edgeExamples, summarize } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A small road drawn from the same arrows the normal view uses.
function Road({ road }) {
  const arrow = { L: '←', R: '→', S: '■' };
  const { left, right, collisions } = summarize(road);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label={`Road ${road}`}>
      {road.split('').map((d, i) => <span key={i} style={{ ...chip, opacity: i < left || i > right ? 0.5 : 1 }}>{arrow[d]} {d}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Collisions: ${collisions}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step && run) return <RoadView run={run} step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a string of L, R and S letters, one letter per car. Output: the number of collisions.</p>
    <Road road={run.input.road} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current road, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'rule-collisions') return <>
    <p>Leading L cars and trailing R cars escape. Every other moving car collides once.</p>
    <Road road={edgeExamples.barrier} />
  </>;
  if (id === 'edge-single-car') return <><p>Example: one car on the road.</p><Road road={edgeExamples.single} /></>;
  if (id === 'edge-stationary-only') return <><p>Example: every car is stationary.</p><Road road={edgeExamples.stationaryOnly} /></>;
  if (id === 'edge-leading-left') return <><p>Example: leading L cars drive off to the left.</p><Road road={edgeExamples.outward} /></>;
  if (id === 'edge-trailing-right') return <><p>Example: trailing R cars drive off to the right.</p><Road road={edgeExamples.sameDirection} /></>;
  if (id === 'edge-stationary-barrier') return <><p>Example: a stationary car stops the moving cars on either side.</p><Road road={edgeExamples.barrier} /></>;
  if (id === 'edge-meeting-cars') return <><p>Example: cars meet from both sides in the middle.</p><Road road={edgeExamples.meeting} /></>;
  if (id === 'edge-empty') return <p role="note">An empty road is rejected by the input check. The answer needs at least one car.</p>;
  if (id === 'edge-cap') return <p role="note">The visualization caps the road at 16 cars so every collision can be drawn.</p>;
  return null;
}
