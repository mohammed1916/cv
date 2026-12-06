// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function RoadRow({ example }) {
  const { n, roads } = example;
  const result = buildTrace(example).result;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>{n} intersections</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {roads.map(([u, v, w], k) => <span key={k} style={chip}>{u}–{v} · {w}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Shortest routes: ${result}`}</output>
  </div>;
}

// One card per intersection: its best time (d) and route count (w) after this step.
// The current intersection is filled, the neighbour is outlined, and settled ones carry a mark.
function IntersectionCards({ step }) {
  const { settled = [], tags = [], current, neighbour } = step;
  return <div aria-label="Intersections after this step" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
    {tags.map((t, i) => {
      const isCurrent = i === current;
      const isNeighbour = i === neighbour;
      const isSettled = settled.includes(i);
      return <div key={i} style={{
        minWidth: 64, padding: '6px 8px', borderRadius: 8, textAlign: 'center', fontFamily: 'monospace',
        border: isNeighbour ? '2px dashed var(--primary)' : '1px solid var(--border)',
        background: isCurrent ? 'var(--primary)' : 'var(--surface2)',
        color: isCurrent ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>
        <div><strong>{i}</strong>{isSettled ? ' ✓' : ''}</div>
        <div>time {t.d === null ? '∞' : t.d}</div>
        <div>routes {t.w}</div>
      </div>
    })}
  </div>;
}

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  const { settled = [], compare } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {compare && <figure aria-label="Route comparison" style={{ margin: 0, textAlign: 'center' }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace' }}>
        <span style={chip}>{compare.left.label}: {compare.left.value}</span>
        <strong aria-label="Comparison">{compare.op}</strong>
        <span style={chip}>{compare.right.label}: {compare.right.value === null ? '∞' : compare.right.value}</span>
      </div>
      <figcaption>{compare.verdict}</figcaption>
    </figure>}
    <IntersectionCards step={step} />
    <small>settled: {settled.length ? settled.join(', ') : 'none'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a number of intersections n and a list of two-way roads, each [u, v, time]. Output: how many shortest routes reach intersection n minus 1.</p>
  </>;
  if (id === 'expected-answer') return <>
    <p>The answer is one count of shortest routes. It is shown at the last intersection once the search is done.</p>
    {run && <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>}
  </>;
  if (EDGE_SCENES[id] !== undefined) {
    const key = EDGE_SCENES[id];
    return <>
      <p>{beat?.narration}</p>
      {key && <RoadRow example={edgeExamples[key]} />}
    </>;
  }
  if (id === 'settle' || id === 'relax' || id === 'done') {
    if (beat?.step) return <StepState step={beat.step} />;
    return null;
  }
  if (id === 'walkthrough') return null;
  return <p>{beat?.narration}</p>;
}
