// Scenes for the guided story. Pictures come from the same run the walkthrough uses.
import { getLearningSteps, sidesOf, edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The rectangles of this run with the square side each one gives.
function SidesRow({ run }) {
  const sides = sidesOf(run.input);
  const best = Math.max(...sides);
  return <div style={row} aria-label="Square side per rectangle">
    {run.input.map(([w, h], i) => <span key={i} style={{ ...chip, borderColor: sides[i] === best ? 'var(--primary)' : 'var(--border)' }}>
      {w}×{h} → {sides[i]}
    </span>)}
  </div>;
}

// Named inputs from the scene text: a small example run, shown with its answer.
function ExampleRun({ rectangles }) {
  const run = { input: rectangles };
  const sides = sidesOf(rectangles);
  const best = Math.max(...sides);
  const count = sides.filter(side => side === best).length;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <SidesRow run={run} />
    <output aria-label="Answer for this example">Largest side {best}; rectangles with it: {count}</output>
  </div>;
}

const EXAMPLE_BY_SCENE = {
  'req-one-rectangle': edgeExamples.single,
  'req-all-tie': edgeExamples.allTie,
  'req-late-reset': edgeExamples.lateReset,
  'req-square-input': edgeExamples.squares,
  'req-orientation': edgeExamples.orientation,
  'req-max-bounds': edgeExamples.bounds,
};

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run });
  const example = EXAMPLE_BY_SCENE[scene.id];
  const isImpl = scene.id.startsWith('impl-');

  if (isImpl) {
    return <div style={{ display: 'grid', gap: 8 }}>
      {beats.map((beat, i) => <p key={i} role="status"><strong>{beat.title}.</strong> {beat.narration}</p>)}
      <SidesRow run={run} />
    </div>;
  }
  if (scene.id === 'problem-input') return <><p>{beats[0].narration}</p><SidesRow run={run} /></>;
  if (example) return <><p>{beats[0].narration}</p><ExampleRun rectangles={example} /></>;
  return <p>{beats[0].narration}</p>;
}
