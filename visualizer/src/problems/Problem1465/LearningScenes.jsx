// Scenes for the guided story. Edge-case scenes draw their own small example; implementation scenes draw the main run's frames.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Boundaries on one axis, with each gap written between neighbouring boundaries.
function Rail({ label, points, gaps = [], highlight = null }) {
  return <div aria-label={`${label} boundaries`} style={{ display: 'grid', gap: 4 }}>
    <strong>{label}</strong>
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontFamily: 'monospace' }}>
      {points.map((p, i) => <span key={i} style={{ display: 'contents' }}>
        <span style={{ padding: '3px 7px', border: '1px solid var(--border)', borderRadius: 6, background: highlight === i ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'transparent', color: 'var(--text)' }}>{p}</span>
        {i < gaps.length && <span style={{ color: highlight === i ? 'var(--primary)' : 'var(--text-dim)' }}>{`—${gaps[i]}—`}</span>}
      </span>)}
    </div>
  </div>;
}

// The two axis measurements of one trace: the sorted boundaries and the gaps per axis.
function axisSummary(run) {
  return ['horizontal', 'vertical'].map(axis => {
    const sort = run.frames.find(f => f.phase === 'sort' && f.snapshot.axis === axis);
    const gap = run.frames.filter(f => f.phase === 'gap' && f.snapshot.axis === axis).at(-1);
    return { axis, points: sort.snapshot.points, gaps: gap.snapshot.gaps, widest: Math.max(...gap.snapshot.gaps) };
  });
}

function EdgeScene({ edge }) {
  const [h, v] = axisSummary(edge.run);
  return <>
    <p>Board {edge.input.h} by {edge.input.w}. Horizontal cuts: {edge.input.horizontalCuts.length ? edge.input.horizontalCuts.join(', ') : 'none'}. Vertical cuts: {edge.input.verticalCuts.length ? edge.input.verticalCuts.join(', ') : 'none'}.</p>
    {[h, v].map(({ axis, points, gaps }) => <Rail key={axis} label={axis === 'horizontal' ? 'Horizontal' : 'Vertical'} points={points} gaps={gaps} highlight={gaps.indexOf(Math.max(...gaps))} />)}
    <output aria-label="Result">Widest gaps {h.widest} and {v.widest}; area {edge.run.result}.</output>
  </>;
}

const IMPLEMENTATION = ['read-input', 'sort-points', 'measure-gaps', 'multiply', 'return-answer'];

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.edge) return <EdgeScene edge={beat.edge} />;
  const id = scene.id;
  if (IMPLEMENTATION.includes(id)) {
    const step = beat?.step;
    if (!step) return <p>Nothing to show for this step.</p>;
    const snap = step.snapshot;
    return <>
      <p role="status">{step.message}</p>
      {snap.points?.length > 0 && <Rail label={snap.axis === 'vertical' ? 'Vertical' : 'Horizontal'} points={snap.points} gaps={snap.gaps} highlight={snap.index} />}
      {id === 'return-answer' && <output aria-label="Result">Answer: {run.result}</output>}
    </>;
  }
  if (id === 'input-output' || id === 'expected-result') {
    return <>
      <p>{beat?.narration}</p>
      <p>Example input: {run.input.h} by {run.input.w} cake, {run.input.horizontalCuts.length} horizontal and {run.input.verticalCuts.length} vertical cuts.</p>
    </>;
  }
  return <p>{beat?.narration ?? scene.title}</p>;
}
