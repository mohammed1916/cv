import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, EDGE_SCENE_EXAMPLE } from './learningSteps.js'

export { getLearningSteps }

const PHASE_OF = { 'impl-start': 'start', 'impl-join': 'join', 'impl-answer': 'answer', 'impl-done': 'done' }

const box = (active, extra = {}) => ({
  minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: active ? 700 : 400,
  background: active ? 'var(--primary)' : 'var(--surface)', color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
  ...extra,
})

// Each node is a box; the line below it is its component root. Nodes that share a root sit in one component.
function Components({ n, roots, highlight = [] }) {
  const list = roots ?? Array.from({ length: n }, (_, i) => i)
  return <div aria-label="Components" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {Array.from({ length: n }, (_, i) => <div key={i} data-root={list[i]} style={{ textAlign: 'center' }}>
      <div style={box(highlight.includes(i))}>{i}</div>
      <small>root {list[i]}</small>
    </div>)}
  </div>
}

// Edges in sorted order. The distance is compared with the query limit; joined edges are marked.
function SortedEdges({ edges, limit, current, joinedUpTo = -1 }) {
  return <table aria-label="Edges sorted by distance" className="guided-table">
    <thead><tr><th>Edge</th><th>Distance</th>{limit !== undefined && <th>Below limit {limit}?</th>}<th>Joined</th></tr></thead>
    <tbody>{edges.map(([u, v, d], i) => <tr key={i} className={current && current[0] === u && current[1] === v ? 'is-current' : ''}>
      <td>{u}-{v}</td><td>{d}</td>
      {limit !== undefined && <td>{d < limit ? 'yes' : 'no'}</td>}
      <td>{i <= joinedUpTo ? 'yes' : ''}</td>
    </tr>)}</tbody>
  </table>
}

function ImplementationFrame({ run, frame }) {
  const { n, edgeList, queries } = run.input
  const sorted = [...edgeList].sort((a, b) => a[2] - b[2])
  const roots = frame.snapshot.roots
  if (frame.phase === 'start') return <>
    <Components n={n} roots={roots} />
    <p>{n} nodes, {n} roots: nothing is joined yet.</p>
  </>
  if (frame.phase === 'join') {
    const [u, v, d] = sorted.find(([a, b, dd]) => frame.snapshot.edge && a === frame.snapshot.edge[0] && b === frame.snapshot.edge[1] && dd !== undefined) ?? []
    const limit = queries[frame.query][2]
    const joinedUpTo = sorted.findIndex(([a, b]) => frame.snapshot.edge && a === frame.snapshot.edge[0] && b === frame.snapshot.edge[1])
    return <>
      <p>Query {frame.query + 1} has limit {limit}. Edge {u}-{v} has distance {d}, which is {d < limit ? 'below' : 'not below'} the limit.</p>
      <Components n={n} roots={roots} highlight={[u, v]} />
      <SortedEdges edges={sorted} limit={limit} current={[u, v]} joinedUpTo={joinedUpTo} />
    </>
  }
  if (frame.phase === 'answer') {
    const [p, q, limit] = queries[frame.query]
    return <>
      <Components n={n} roots={roots} highlight={[p, q]} />
      <p>Nodes {p} and {q} have roots {roots[p]} and {roots[q]}: {frame.verdict ? 'equal, so connected' : 'different, so not connected'}. Limit {limit}.</p>
    </>
  }
  return <>
    <Components n={n} roots={roots} />
    <p>Answers in query order: {run.result.map(String).join(', ')}.</p>
  </>
}

function EdgeExample({ example }) {
  const run = buildTrace(parseInput(example.input))
  const final = run.frames.at(-1).snapshot.roots
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <Components n={run.input.n} roots={final} />
    <SortedEdges edges={[...run.input.edgeList].sort((a, b) => a[2] - b[2])} />
    <table aria-label="Edge example queries" className="guided-table">
      <thead><tr><th>Query</th><th>p</th><th>q</th><th>limit</th><th>Answer</th></tr></thead>
      <tbody>{run.input.queries.map(([p, q, limit], j) => <tr key={j}>
        <td>{j + 1}</td><td>{p}</td><td>{q}</td><td>{limit}</td><td>{String(run.result[j])}</td>
      </tr>)}</tbody>
    </table>
  </section>
}

// Edge scenes show their authored example and the final components it produces. Implementation scenes draw each trace frame.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const exampleKey = EDGE_SCENE_EXAMPLE[scene.id]
  const example = exampleKey ? EDGE_EXAMPLES[exampleKey] : null
  const phase = PHASE_OF[scene.id]
  const frames = run && phase ? run.frames.filter(f => f.phase === phase) : []
  return <>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {example && <EdgeExample example={example} />}
    {frames.map((frame, i) => <ImplementationFrame key={i} run={run} frame={frame} />)}
  </>
}
