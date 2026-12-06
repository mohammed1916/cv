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

// One column per rectangle: bar height is its square side. The current rectangle is outlined, and winners at this frame are filled.
function SideBars({ run, step }) {
  const sides = sidesOf(run.input);
  const top = Math.max(...sides, 1);
  const snap = step?.snapshot;
  const current = step && step.index >= 0 ? step.index : -1;
  const bestNow = snap ? snap.maxSide : null;
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div role="img" aria-label="Bar per rectangle, height equal to its square side" style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 110, padding: '0 4px', borderBottom: '1px solid var(--border)' }}>
      {run.input.map(([w, h], i) => {
        const isCurrent = i === current;
        const isWinner = bestNow !== null && sides[i] === bestNow && i <= (current < 0 ? run.input.length - 1 : current);
        return <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2, width: 34 }}>
          <div style={{
            width: 26,
            height: Math.max(4, Math.round((sides[i] / top) * 90)),
            background: isWinner ? 'var(--primary)' : 'var(--surface2)',
            border: `2px solid ${isCurrent ? 'var(--primary)' : 'var(--border)'}`,
            borderRadius: 4,
          }} />
          <span style={{ fontFamily: 'monospace', fontSize: 11 }}>{w}×{h}</span>
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--muted)' }}>side {sides[i]}</span>
        </div>;
      })}
    </div>
    {snap && <output aria-label="Tracker state" style={{ fontFamily: 'monospace' }}>
      best side {snap.maxSide} · count {snap.count}
    </output>}
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run });
  const example = EXAMPLE_BY_SCENE[scene.id];
  const isImpl = scene.id.startsWith('impl-');

  if (isImpl) {
    return <div style={{ display: 'grid', gap: 8 }}>
      {beats.map((beat, i) => <div key={i} style={{ display: 'grid', gap: 6 }}>
        <p role="status"><strong>{beat.title}.</strong> {beat.narration}</p>
        <SideBars run={run} step={beat.step} />
      </div>)}
    </div>;
  }
  if (scene.id === 'alt-single-pass' || scene.id === 'select-single-pass') {
    const finalStep = run.frames[run.frames.length - 1];
    return <><p>{beats[0].narration}</p><SideBars run={run} step={finalStep} /></>;
  }
  if (scene.id === 'problem-input') return <><p>{beats[0].narration}</p><SidesRow run={run} /></>;
  if (example) return <><p>{beats[0].narration}</p><ExampleRun rectangles={example} /></>;
  return <p>{beats[0].narration}</p>;
}
