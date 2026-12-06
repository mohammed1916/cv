// Scenes for the guided story. Every beat is a real frame from buildTrace in algorithm.js.
import { useState } from 'react';
import { buildTrace, parseInput } from './algorithm';

export const SCENES = [
  { id: 'setup', title: 'Set up the walk' },
  { id: 'walk', title: 'Walk in sorted order' },
  { id: 'answer', title: 'Read the smallest gap' },
];

const MAX_WALK_BEATS = 12;

// Keep at most `limit` items, spread evenly and always including the first and last.
function capBeats(items, limit) {
  if (items.length <= limit) return items;
  const picked = [];
  for (let i = 0; i < limit; i++) picked.push(items[Math.round((i * (items.length - 1)) / (limit - 1))]);
  return picked;
}

// Beats for one scene. Each beat is { title, narration, frame }, where frame is an unmodified trace frame.
export function getLearningSteps({ scene, run }) {
  const frames = run?.frames ?? [];
  const beat = (title, frame) => ({
    title,
    narration: frame.why ?? frame.message,
    frame,
  });
  if (scene === 'setup') {
    return frames.slice(0, 1).map(frame => beat('Nothing visited yet', frame));
  }
  if (scene === 'answer') {
    return frames.filter(frame => frame.phase === 'done').map(frame => beat('Smallest gap found', frame));
  }
  if (scene === 'walk') {
    const walk = frames.filter(frame => frame.phase === 'descend' || frame.phase === 'visit');
    return capBeats(walk, MAX_WALK_BEATS).map(frame => beat(
      frame.phase === 'visit' ? 'Compare with the previous value' : 'Go left first',
      frame,
    ));
  }
  return [];
}

// Build a trace for the given level-order input, or return an error message.
function traceFor(text) {
  try {
    return { run: buildTrace(parseInput(text)) };
  } catch (error) {
    return { error: error.message };
  }
}

export default function LearningScenes({ input = '[4,2,6,1,3]', sceneId = 'walk' }) {
  const { run, error } = traceFor(input);
  const [index, setIndex] = useState(0);
  if (error) return <p role="alert">{error}</p>;
  const steps = getLearningSteps({ scene: sceneId, run });
  if (!steps.length) return null;
  const current = steps[Math.min(index, steps.length - 1)];
  const { frame } = current;
  return <section aria-label="Learning scene" style={{ display: 'grid', gap: 8 }}>
    <h3>{current.title}</h3>
    <p>{current.narration}</p>
    <div aria-label="Sorted values so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {frame.order.length ? frame.order.map((value, i) => <span key={`${value}-${i}`} style={{ fontFamily: 'monospace', padding: '2px 6px', border: '1px solid var(--border)', borderRadius: 6 }}>{value}</span>) : <em>no values yet</em>}
    </div>
    <output aria-label="Tracking state">prev: {frame.prev ?? 'none'} | best: {frame.best ?? 'none'}</output>
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button type="button" onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0}>Back</button>
      <span>{Math.min(index, steps.length - 1) + 1} / {steps.length}</span>
      <button type="button" onClick={() => setIndex(i => Math.min(steps.length - 1, i + 1))} disabled={index >= steps.length - 1}>Next</button>
    </div>
  </section>;
}
