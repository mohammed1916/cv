// Scene renderer for the guided story. Problem-specific pictures come from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

export default function LearningScenes({ scene, beat, run }) {
  const narration = beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration
  const edge = EDGE_CASES[scene.id]
  if (edge) {
    // The tries come from the real trace of the fixed example pile.
    const tries = buildTrace(edge.n).frames.filter(frame => frame.snapshot.k !== null && frame.snapshot.stones === edge.n)
    return <>
      <p>{narration}</p>
      <table className="guided-table">
        <thead><tr><th>Remove</th><th>Opponent is left with</th><th>Opponent</th></tr></thead>
        <tbody>{tries.map((frame, i) => <tr key={i}>
          <td>{frame.snapshot.k * frame.snapshot.k}</td><td>{frame.snapshot.next}</td>
          <td>{frame.snapshot.win[frame.snapshot.next] ? 'wins' : 'loses'}</td>
        </tr>)}</tbody>
      </table>
      <p>The first player {edge.answer ? 'wins' : 'loses'} with {edge.n} stones.</p>
    </>
  }
  const stones = beat?.step?.snapshot?.stones
  return <>
    <p>{narration}</p>
    {stones !== undefined && <p>Current pile: <code>{stones}</code> stones.</p>}
  </>
}
