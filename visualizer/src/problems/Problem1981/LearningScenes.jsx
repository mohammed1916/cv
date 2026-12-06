// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { edgeExamples, summarize } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The matrix with the row just added highlighted. row = -1 means no row has been read yet.
function Rows({ mat, current = -1 }) {
  return <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4, justifyItems: 'center' }}>
    {mat.map((values, r) => <li key={r} style={{
      ...chip, fontWeight: r === current ? 700 : 400,
      borderColor: r === current ? 'var(--primary)' : 'var(--border)',
    }}>Row {r}: {values.join(' · ')}</li>)}
  </ul>;
}

// Totals placed on a number line between the smallest and largest value that matters, with the target marked.
// Each total sits at its real position, so the gap to the target is visible as distance.
function NumberLine({ sums, target }) {
  if (!sums.length) return null;
  const lo = Math.min(sums[0], target);
  const hi = Math.max(sums[sums.length - 1], target);
  const span = Math.max(hi - lo, 1);
  const at = value => `${((value - lo) / span) * 100}%`;
  const nearest = Math.min(...sums.map(total => Math.abs(total - target)));
  return <figure aria-label="Totals on a number line" style={{ width: '100%', margin: '12px 0' }}>
    <div style={{ position: 'relative', height: 40, borderBottom: '2px solid var(--border)' }}>
      {sums.map(total => <span key={total} title={`${total}`} style={{
        position: 'absolute', left: at(total), bottom: 0, width: 8, height: 14, marginLeft: -4,
        background: Math.abs(total - target) === nearest ? 'var(--primary)' : 'var(--surface2)',
        border: '1px solid var(--border)', borderRadius: 2,
      }} />)}
      <span aria-label="Target" style={{
        position: 'absolute', left: at(target), top: 0, bottom: 0, width: 0, borderLeft: '2px dashed var(--text)',
      }} />
    </div>
    <figcaption style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: 12 }}>
      <span>{lo}</span><span>target {target}</span><span>{hi}</span>
    </figcaption>
  </figure>;
}

function SumsExample({ example }) {
  const { sums, result } = summarize(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Rows mat={example.mat} />
    <div aria-label="Reachable totals" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {sums.map(total => <span key={total} style={chip}>{total}</span>)}
    </div>
    <NumberLine sums={sums} target={example.target} />
    <output aria-label="Answer for this example">{`Target ${example.target}: smallest distance ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the matrix, the totals after this frame, and their distances to the target.
function StepState({ step }) {
  const { sums = [], target, row, mat = [] } = step.snapshot ?? {};
  const current = typeof row === 'number' ? row : -1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Rows mat={mat} current={current} />
    {current >= 0 && <small>after row {current}: {sums.length} distinct totals</small>}
    {current < 0 && <small>only the empty total 0 is reachable</small>}
    <div aria-label="Reachable totals" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {sums.map(total => <span key={total} style={{ ...chip, background: Math.abs(total - target) === 0 ? 'var(--primary-glow)' : 'var(--surface2)' }}>{total}</span>)}
    </div>
    <NumberLine sums={sums} target={target} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a matrix of rows and a target. Output: the smallest absolute difference.</p>
    {run?.input && <Rows mat={run.input.mat} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'edge-all-above') return <SumsExample example={edgeExamples.allAbove} />;
  if (id === 'edge-all-below') return <SumsExample example={edgeExamples.allBelow} />;
  if (id === 'edge-duplicate-values') return <SumsExample example={edgeExamples.duplicates} />;
  if (id === 'distance-rule' || id === 'reachable-only') return <SumsExample example={edgeExamples.exact} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
