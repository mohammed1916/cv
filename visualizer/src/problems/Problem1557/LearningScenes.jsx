import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const Vertices = ({ n, counts, chosen = [] }) => <div className="guided-learning__pieces">
  {Array.from({ length: n }, (_, v) => <span key={v} className="guided-learning__piece" data-tone={chosen.includes(v) ? 'chosen' : undefined}>
    {v}{counts ? ` (in: ${counts[v]})` : ''}
  </span>)}
</div>

const Arrows = ({ edges }) => <div className="guided-learning__pieces">
  {edges.length ? edges.map(([a, b]) => <span key={`${a}-${b}`} className="guided-learning__piece">{a} to {b}</span>) : <span>no arrows</span>}
</div>

const EDGE_SCENE_KEYS = { 'edge-isolated': 'isolated', 'edge-single': 'single', 'edge-chain': 'chain', 'edge-shared-target': 'sharedTarget' }

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (EDGE_SCENE_KEYS[id]) {
    const example = EDGE_EXAMPLES[EDGE_SCENE_KEYS[id]]
    const result = buildTrace(example).result
    return <>
      <Vertices n={example.n} chosen={result} />
      <Arrows edges={example.edges} />
      <p>Chosen starts: {result.join(', ')}</p>
    </>
  }
  if (id === 'problem-input') return <>
    <p>{run.input.n} vertices, {run.input.edges.length} arrows.</p>
    <Arrows edges={run.input.edges} />
  </>
  if (id === 'problem-output') return <Vertices n={run.input.n} chosen={run.result} />
  if (id === 'req-output-set') return <Vertices n={run.input.n} chosen={run.result} />
  if (id === 'req-reach-all') return <Vertices n={run.input.n} chosen={run.result} />
  if (id === 'req-no-self-loop') return <p>Allowed arrows join two different vertices, for example 0 to 1.</p>
  if (id === 'req-acyclic') return <p>The parser checks for cycles before the trace starts.</p>
  if (id === 'req-order-free') return <Arrows edges={run.input.edges} />
  if (id === 'intuition-arrow') return <Arrows edges={[[0, 1], [1, 2]]} />
  if (id === 'intuition-source') return <Vertices n={3} counts={[0, 1, 1]} chosen={[0]} />
  if (id === 'intuition-backwards') return <Arrows edges={[[0, 1], [1, 2]]} />
  if (id === 'alt-brute-force' || id === 'alt-reverse-walk' || id === 'alt-indegree-count') return <p>Compare this with the chosen approach in the next stage.</p>
  if (id === 'selected-indegree') return <p>Count incoming arrows, then keep the vertices with count zero.</p>
  const counts = run.frames.at(-1)?.snapshot?.indegree
  return <Vertices n={run.input.n} counts={counts} chosen={run.result} />
}
