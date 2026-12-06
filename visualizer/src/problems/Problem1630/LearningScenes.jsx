// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

export { getLearningSteps }

const cell = (active, tone) => ({
  minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)',
  fontWeight: active ? 700 : 400,
  background: active ? (tone === 'sorted' ? 'var(--primary)' : 'var(--surface-strong, var(--surface))') : 'var(--surface)',
  color: active && tone === 'sorted' ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// The full nums array as cells. Positions inside the query window [l, r] are shaded; l and r carry labels.
function NumsRow({ nums, l = -1, r = -1 }) {
  return <figure aria-label="nums array" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {nums.map((value, i) => <span key={i} style={cell(i >= l && i <= r && l >= 0)}>{value}</span>)}
    </div>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', fontSize: '0.8em' }}>
      {nums.map((_, i) => <span key={i} style={{ minWidth: 40, textAlign: 'center' }}>
        {i === l ? 'l' : i === r ? 'r' : i}
      </span>)}
    </div>
  </figure>
}

// The slice of one query, and then its sorted copy. Each sorted cell shows its gap to the cell before it.
function SortedRow({ values, gaps = true }) {
  return <figure aria-label="Sorted copy" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end' }}>
      {values.map((value, i) => <span key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {gaps && i > 0 && <small>{value - values[i - 1]}</small>}
        {(!gaps || i === 0) && <small>&nbsp;</small>}
        <span style={cell(true, 'sorted')}>{value}</span>
      </span>)}
    </div>
    {gaps && values.length > 1 && <figcaption>Gaps are the small numbers above each cell after the first. The first gap is {values[1] - values[0]}.</figcaption>}
  </figure>
}

const edgeRun = key => buildTrace(parseInput(EDGE_EXAMPLES[key].input))

// Scenes show the same run the walkthrough uses. Edge scenes show their own fixed edge run.
export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (!run) return null;
  const frames = run.frames.filter(frame => frame.phase === id);

  if (id === 'input-output') return <>
    <NumsRow nums={run.input.nums} />
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {run.input.l.map((a, q) => <span key={q} className="guided-learning__piece">query {q + 1}: l = {a}, r = {run.input.r[q]}</span>)}
    </div>
    <p>The answer is {run.result.length ? run.result.map(String).join(', ') : 'not ready yet'}.</p>
  </>;
  if (id === 'question') {
    const q = run.input.l.length ? 0 : -1;
    return <>
      <p>Can the values from l to r be put in an order with equal gaps?</p>
      {q >= 0 && <NumsRow nums={run.input.nums} l={run.input.l[q]} r={run.input.r[q]} />}
    </>;
  }
  if (id === 'constant-subarray' || id === 'two-positions' || id === 'inconsistent-gap') {
    const edge = edgeRun(id);
    const values = edge.input.nums;
    const sorted = [...values].sort((x, y) => x - y);
    return <>
      <NumsRow nums={values} l={0} r={values.length - 1} />
      {id === 'inconsistent-gap' ? <SortedRow values={sorted} /> : <SortedRow values={sorted} />}
      <p role="status">Answer for this edge input: {String(edge.result[0])}.</p>
    </>;
  }
  if (id === 'signed-values') {
    const values = [-6, 10, -2, 2, 6, -10]
    return <>
      <NumsRow nums={values} l={0} r={5} />
      <SortedRow values={[...values].sort((x, y) => x - y)} />
    </>;
  }
  if (['query', 'sort', 'check', 'done'].includes(id)) return <>
    {frames.length === 0 && <p>No frame of this phase in the current run.</p>}
    {frames.map((frame, k) => <div key={k}>
      {(id === 'query' || id === 'check') && frame.l >= 0 && <NumsRow nums={run.input.nums} l={frame.l} r={frame.r} />}
      {id === 'sort' && frame.snapshot?.part && <SortedRow values={frame.snapshot.part} />}
      {id === 'check' && frame.snapshot?.part && <SortedRow values={frame.snapshot.part} />}
      {id === 'done' && <p>{run.result.map((v, i) => `query ${i + 1}: ${v}`).join(', ')}</p>}
      <p role="status">{frame.message}</p>
    </div>)}
  </>;
  if (['input-shape', 'inclusive-window', 'order-free', 'original-unchanged', 'answer-order', 'sort-then-compare', 'common-gap', 'one-failure'].includes(id)) {
    const q = 0
    return <>
      <NumsRow nums={run.input.nums} l={run.input.l[q]} r={run.input.r[q]} />
      <p>{scene.title}</p>
    </>;
  }
  return <p>{scene.title}</p>;
}
