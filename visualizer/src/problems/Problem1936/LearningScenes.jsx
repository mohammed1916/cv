// Guided scenes for Problem 1936. Each picture is a ladder drawn from the same trace frames the walkthrough uses.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Heights of the rungs a climb must add: spaced by dist from the lower end of the gap.
function placements(frame) {
  const heights = [];
  for (let i = 1; i <= frame.need; i++) heights.push(frame.from + frame.dist * i);
  return heights;
}

// The ladder as a horizontal scale: ground at the left (height 0), the tallest rung at the right.
// Existing rungs are solid, inserted rungs are dashed, and the climb under review is shaded.
function Ladder({ rungs, inserted = [], from = null, to = null, passedUpTo = null }) {
  const top = Math.max(1, ...rungs, ...inserted);
  const at = h => `${(h / top) * 100}%`;
  const marker = (h, kind) => <span key={`${kind}-${h}`} aria-label={`${kind} at ${h}`} style={{
    position: 'absolute', left: at(h), top: kind === 'added' ? 4 : 22, transform: 'translateX(-50%)',
    minWidth: 26, textAlign: 'center', fontFamily: 'monospace', fontSize: 12, padding: '2px 4px', borderRadius: 6,
    border: kind === 'added' ? '1px dashed var(--primary)' : '1px solid var(--border)',
    background: kind === 'added' ? 'var(--surface)' : 'var(--surface2)',
    color: 'var(--text)', opacity: passedUpTo === null || h <= passedUpTo ? 1 : 0.4,
  }}>{h}</span>;
  return <div aria-label="Ladder" style={{ position: 'relative', width: '100%', maxWidth: 420, height: 52, margin: '8px auto' }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 36, height: 3, background: 'var(--border)' }} />
    <span style={{ position: 'absolute', left: 0, top: 40, fontFamily: 'monospace', fontSize: 11 }}>ground 0</span>
    {from !== null && to !== null && <div aria-label="Current climb" style={{
      position: 'absolute', left: at(from), width: `${((to - from) / top) * 100}%`, top: 30, height: 15,
      background: 'var(--primary)', opacity: 0.35, borderRadius: 4,
    }} />}
    {inserted.map((h, i) => marker(h, 'added', i))}
    {[...new Set(rungs)].map(h => marker(h, 'rung'))}
  </div>;
}

// The climbs of one example, each marked with the rungs it needs, drawn on the ladder.
function ClimbRow({ example }) {
  const { frames, result } = buildTrace(example);
  const climbs = frames.filter(frame => frame.phase === 'climb');
  const inserted = climbs.flatMap(placements);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Ladder rungs={example.rungs} inserted={inserted} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {climbs.map(frame => <span key={frame.to} style={chip}>{frame.from} → {frame.to}: gap {frame.gap}{frame.need ? `, add ${frame.need}` : ', ok'}</span>)}
    </div>
    <output aria-label="Rungs to add">{`Limit ${example.dist}. Rungs to add: ${result}.`}</output>
  </div>;
}

// The current implementation operation: the climb it checks, the rungs it adds, and the running total.
function ClimbState({ step }) {
  if (step.phase === 'done') {
    const { frames } = buildTrace({ rungs: step.rungs, dist: step.dist });
    const inserted = frames.filter(frame => frame.phase === 'climb').flatMap(placements);
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <Ladder rungs={step.rungs} inserted={inserted} />
      <output aria-label="Result">{`Total rungs to add: ${step.added}`}</output>
    </div>;
  }
  // Rungs added by every climb up to and including this one, so the picture accumulates as the loop runs.
  const { frames } = buildTrace({ rungs: step.rungs, dist: step.dist });
  const inserted = frames.filter(frame => frame.phase === 'climb' && frame.to <= step.to).flatMap(placements);
  const current = { ...step, need: step.need };
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Ladder rungs={step.rungs} inserted={inserted} from={step.from} to={step.to} passedUpTo={step.to} />
    <span style={chip} aria-label="Current climb">{current.from} → {current.to} (gap {current.gap}, limit {current.dist})</span>
    <output aria-label="Rungs added">{`Added in this climb: ${step.need}. Running total: ${step.added}.`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <ClimbState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: rung heights, strictly increasing, and a distance limit. Output: the number of rungs to add.</p>
    {run && <ClimbRow example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{String(run.result)}</output>}
  </>;
  if (id === 'edge-single-rung') return <ClimbRow example={edgeExamples.single} />;
  if (id === 'edge-first-rung-far') return <ClimbRow example={edgeExamples.far} />;
  if (id === 'edge-exact-multiple') return <ClimbRow example={edgeExamples.exact} />;
  if (id === 'edge-not-multiple') return <ClimbRow example={edgeExamples.uneven} />;
  if (id === 'edge-gap-equals-dist') return <ClimbRow example={edgeExamples.boundary} />;
  if (id === 'edge-gap-one-over') return <ClimbRow example={edgeExamples.boundary} />;
  if (id === 'edge-consecutive-rungs') return <ClimbRow example={edgeExamples.wide} />;
  if (id === 'edge-wide-dist') return <ClimbRow example={edgeExamples.wide} />;
  return null;
}
