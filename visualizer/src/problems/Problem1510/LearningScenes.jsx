// Scene renderer for the guided story. Problem-specific pictures come from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Row of stone counts 0 to the current count. Winning counts are green, losing counts are blue,
// the current count has a heavy border, and the opponent count reached by the current square move is outlined.
function CountStrip({ snapshot, phase }) {
  const { stones, next, win } = snapshot
  const reached = next !== null && next !== undefined && phase !== 'pos' ? next : null
  return <div role="img" aria-label={`Stone counts 0 to ${stones}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {Array.from({ length: stones + 1 }, (_, i) => {
      const state = win[i] ? 'win' : 'lose'
      return <div key={i} data-state={state} style={{
        minWidth: 34, padding: '4px 5px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)',
        border: `${i === stones ? 2 : 1}px solid ${i === reached ? 'var(--primary)' : i === stones ? 'var(--text)' : 'var(--border)'}`,
        background: win[i] ? 'color-mix(in srgb, var(--success) 35%, var(--surface2))' : 'color-mix(in srgb, var(--primary) 35%, var(--surface2))',
      }}><div>{i}</div><small>{win[i] ? 'W' : 'L'}</small></div>
    })}
  </div>
}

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
  const step = beat?.step
  const snapshot = step?.snapshot
  const stones = snapshot?.stones
  const move = snapshot?.k !== null && snapshot?.k !== undefined
  return <>
    <p>{narration}</p>
    {snapshot && <CountStrip snapshot={snapshot} phase={step.phase} />}
    {stones !== undefined && <p>Current pile: <code>{stones}</code> stones.</p>}
    {move && <p>Square removed: <code>{snapshot.k * snapshot.k}</code>, opponent is left with <code>{snapshot.next}</code> stones, which is {snapshot.win[snapshot.next] ? 'a win for the opponent' : 'a losing count for the opponent'}.</p>}
  </>
}
