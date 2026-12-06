import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

// Vertices as boxes. The in-arrow count is shown under each vertex when the frame carries counts.
// A highlighted edge endpoint marks the arrow being counted, and chosen vertices are filled.
function VertexRow({ n, counts, chosen = [], edge = null, zeroHint = false }) {
  const [from, to] = edge ?? []
  return <div aria-label="Vertices" className="guided-learning__pieces" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {Array.from({ length: n }, (_, v) => {
      const isChosen = chosen.includes(v)
      const isTarget = v === to
      const isSource = v === from
      const border = isTarget ? '2px solid var(--primary)' : isSource ? '2px dashed var(--primary)' : '1px solid var(--border)'
      return <div key={v} className="guided-learning__piece" data-tone={isChosen ? 'chosen' : undefined} data-role={isTarget ? 'target' : isSource ? 'source' : undefined}
        style={{ minWidth: 54, textAlign: 'center', fontFamily: 'monospace', padding: '6px 8px', borderRadius: 8, border,
          background: isChosen ? 'var(--primary)' : 'var(--surface)', color: isChosen ? 'var(--on-primary, #fff)' : 'var(--text)' }}>
        <div style={{ fontWeight: 700 }}>{v}</div>
        {counts ? <div style={{ fontSize: 12 }}>in: {counts[v]}</div> : null}
        {zeroHint && counts && counts[v] === 0 ? <div style={{ fontSize: 11 }}>no arrows in</div> : null}
      </div>
    })}
  </div>
}

// Arrows as a list. The arrow being counted is marked.
function ArrowList({ edges, current = null }) {
  if (!edges.length) return <p>No arrows.</p>
  return <ul aria-label="Arrows" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {edges.map(([a, b]) => {
      const hot = current && current[0] === a && current[1] === b
      return <li key={`${a}-${b}`} className="guided-learning__piece" data-tone={hot ? 'chosen' : undefined}
        style={{ fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)',
          background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{a} to {b}</li>
    })}
  </ul>
}

const EDGE_SCENE_KEYS = { 'edge-isolated': 'isolated', 'edge-single': 'single', 'edge-chain': 'chain', 'edge-shared-target': 'sharedTarget' }

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  // The current frame drives the picture for phase scenes; fall back to the final frame when none is given.
  const step = beat?.step ?? run?.frames?.at(-1)
  const counts = step?.snapshot?.indegree
  const edgeNow = step?.snapshot?.edge ?? null
  const chosen = step?.snapshot?.sources ?? []

  if (EDGE_SCENE_KEYS[id]) {
    const example = EDGE_EXAMPLES[EDGE_SCENE_KEYS[id]]
    const exampleRun = buildTrace(example)
    const finalCounts = exampleRun.frames.at(-1).snapshot.indegree
    return <>
      <VertexRow n={example.n} counts={finalCounts} chosen={exampleRun.result} zeroHint />
      <ArrowList edges={example.edges} />
      <p>Chosen starts: {exampleRun.result.length ? exampleRun.result.join(', ') : 'none'}</p>
    </>
  }
  if (id === 'problem-input') return <>
    <p>{run.input.n} vertices, {run.input.edges.length} arrows.</p>
    <ArrowList edges={run.input.edges} />
  </>
  if (id === 'problem-output') return <VertexRow n={run.input.n} chosen={run.result} />
  if (id === 'req-output-set') return <>
    <VertexRow n={run.input.n} chosen={run.result} />
    <p>Listed in increasing order: {run.result.join(', ')}</p>
  </>
  if (id === 'req-reach-all') return <VertexRow n={run.input.n} chosen={run.result} />
  if (id === 'req-no-self-loop') return <ArrowList edges={[[0, 1], [1, 2]]} />
  if (id === 'req-acyclic') return <ArrowList edges={[[0, 1], [1, 2]]} />
  if (id === 'req-order-free') return <ArrowList edges={run.input.edges} />
  if (id === 'intuition-arrow') return <>
    <VertexRow n={3} counts={[0, 1, 1]} chosen={[0]} edge={[0, 1]} />
    <ArrowList edges={[[0, 1], [1, 2]]} current={[0, 1]} />
  </>
  if (id === 'intuition-source') return <VertexRow n={3} counts={[0, 1, 1]} chosen={[0]} zeroHint />
  if (id === 'intuition-backwards') return <>
    <ArrowList edges={[[0, 1], [1, 2]]} current={[0, 1]} />
    <p>Walking backwards from 2 reaches 1, then 0, which has no incoming arrow.</p>
  </>
  if (id === 'alt-brute-force' || id === 'alt-reverse-walk' || id === 'alt-indegree-count') return <p>Compare this with the chosen approach in the next stage.</p>
  if (id === 'selected-indegree') return <>
    <VertexRow n={run.input.n} counts={run.frames.at(-1).snapshot.indegree} chosen={run.result} zeroHint />
    <p>Count incoming arrows, then keep the vertices with count zero.</p>
  </>
  if (id === 'start') return <VertexRow n={run.input.n} counts={counts ?? Array(run.input.n).fill(0)} />
  if (id === 'count') return <>
    <VertexRow n={run.input.n} counts={counts} edge={edgeNow} />
    <ArrowList edges={run.input.edges} current={edgeNow} />
  </>
  if (id === 'collect') return <VertexRow n={run.input.n} counts={counts ?? run.frames.at(-1).snapshot.indegree} chosen={chosen.length ? chosen : run.result} zeroHint />
  if (id === 'done') return <VertexRow n={run.input.n} counts={counts ?? run.frames.at(-1).snapshot.indegree} chosen={run.result} />
  return <VertexRow n={run.input.n} counts={counts} chosen={run.result} />
}
