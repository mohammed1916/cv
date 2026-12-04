import { buildTrace } from './algorithm.js'
import { EDGE_CASES } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const Chips = ({ items }) => <div className="guided-learning__pieces">
  {items.map((item, i) => <span key={i} className="guided-learning__piece">{String(item)}</span>)}
</div>

// Requirement scenes show their own fixed input, so the picture matches the sentences beside it.
function EdgeView({ edge }) {
  const run = buildTrace(edge.input)
  const sorted = run.frames.find(f => f.phase === 'sort')?.snapshot.sorted ?? []
  return <>
    <p><strong>Example input</strong></p>
    <Chips items={edge.input.arr} />
    <p>k = {edge.input.k}. Sorted group sizes: {sorted.length ? sorted.join(', ') : 'none'}. Result: {run.result}.</p>
  </>
}

// Implementation scenes show the state recorded in that trace frame.
function StepView({ beat }) {
  if (beat.fallback || !beat.step) return null
  const s = beat.step.snapshot
  return <table className="guided-table">
    <thead><tr><th>Value</th><th>Count</th></tr></thead>
    <tbody>{s.counts.map(row => <tr key={row.value}><td>{row.value}</td><td>{row.count}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat }) {
  const edge = EDGE_CASES[scene.id]
  return <>
    {edge && <EdgeView edge={edge} />}
    {beat?.step && <StepView beat={beat} />}
    <p>{beat?.narration}</p>
  </>
}
