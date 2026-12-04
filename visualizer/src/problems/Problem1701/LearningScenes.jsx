// Scenes for the guided story. Narration and frame selection live in learningSteps.js.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

export { getLearningSteps }

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const edge = EDGE_EXAMPLES[scene.id]
  const trace = edge ? buildTrace(parseInput(edge)) : run
  const orders = trace?.frames?.at(-1)?.snapshot?.orders ?? []
  return <>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
    {edge && orders.length > 0 && <table className="waiting-time-view" aria-label="Edge example orders">
      <thead><tr><th>Order</th><th>Arrives</th><th>Starts</th><th>Done</th><th>Waits</th></tr></thead>
      <tbody>{orders.map((o, i) => <tr key={i}><td>{i + 1}</td><td>{o.arrival}</td><td>{o.start}</td><td>{o.finish}</td><td>{o.wait}</td></tr>)}</tbody>
    </table>}
  </>
}
