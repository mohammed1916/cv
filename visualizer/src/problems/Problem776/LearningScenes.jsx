// Learning scenes for Split BST. Every beat is taken from a real frame of buildTrace.
import { useState } from 'react';

export const SCENES = [
  { id: 'target', title: 'Choose the target' },
  { id: 'walk', title: 'Sort each node' },
  { id: 'result', title: 'Read the two trees' },
];

// Long runs keep only the first visit beats, so the walk stays short. The result scene shows the final frame.
const MAX_VISIT_BEATS = 12;

function beatFor(frame, target) {
  return {
    title: frame.message.split(':')[0] || frame.activeLine,
    narration: frame.why,
    frame,
    target,
  };
}

// Returns the beats for one scene of a run. run.frames come from buildTrace; run.input.target is the split value.
export function getLearningSteps({ scene, run }) {
  const frames = run?.frames ?? [];
  const target = run?.input?.target;
  if (!frames.length) return [];
  const start = frames.find(frame => frame.phase === 'start');
  const done = frames.find(frame => frame.phase === 'done');
  const visits = frames.filter(frame => frame.phase === 'visit');
  const kept = visits.length > MAX_VISIT_BEATS ? visits.slice(0, MAX_VISIT_BEATS - 1) : visits;
  if (scene === 'target') return start ? [beatFor(start, target)] : [];
  if (scene === 'walk') return kept.map(frame => beatFor(frame, target));
  if (scene === 'result') return done ? [beatFor(done, target)] : [];
  return [];
}

function Beat({ beat, index, total }) {
  const { frame } = beat;
  const compare = frame.compare;
  return <section aria-label="Learning beat" style={{ display: 'grid', gap: 8, justifyItems: 'center', textAlign: 'center' }}>
    <small>Beat {index + 1} of {total}</small>
    <h3>{beat.title}</h3>
    <p>{beat.narration}</p>
    {compare && <output aria-label="Comparison">{compare.left.value} {compare.op} {compare.right.value}: {compare.verdict}</output>}
    <p><small>{frame.activeLine}</small></p>
  </section>;
}

export default function Problem776LearningScenes({ run }) {
  const [sceneId, setSceneId] = useState(SCENES[0].id);
  const [index, setIndex] = useState(0);
  const beats = getLearningSteps({ scene: sceneId, run });
  const current = Math.min(index, Math.max(beats.length - 1, 0));
  const pick = id => { setSceneId(id); setIndex(0); };
  return <div style={{ display: 'grid', gap: 12 }}>
    <nav aria-label="Scenes" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      {SCENES.map(scene => <button key={scene.id} type="button" aria-pressed={scene.id === sceneId} onClick={() => pick(scene.id)}>{scene.title}</button>)}
    </nav>
    {beats.length ? <Beat beat={beats[current]} index={current} total={beats.length} /> : <p>No beats for this scene.</p>}
    {beats.length > 1 && <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
      <button type="button" disabled={current === 0} onClick={() => setIndex(current - 1)}>Previous</button>
      <button type="button" disabled={current >= beats.length - 1} onClick={() => setIndex(current + 1)}>Next</button>
    </div>}
  </div>;
}
