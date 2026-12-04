import { buildTrace } from './algorithm'
import { getLearningSteps, edgeExamples } from './learningSteps'

export { getLearningSteps }

// One row per round, taken from the trace frames the walkthrough also uses.
function RoundTable({ run }) {
  const rounds = run.frames.filter(frame => frame.phase === 'round')
  if (!rounds.length) return <p>No round is played for this input.</p>
  return <table className="guided-table">
    <thead><tr><th>Round</th><th>Teams in</th><th>Matches</th><th>Bye</th><th>Total so far</th></tr></thead>
    <tbody>{rounds.map(({ snapshot }) => <tr key={snapshot.round}>
      <td>{snapshot.round}</td><td>{snapshot.teams}</td><td>{snapshot.pairs}</td><td>{snapshot.bye ? 'yes' : 'no'}</td><td>{snapshot.matches}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (edgeExamples[id] !== undefined) {
    const edge = buildTrace(edgeExamples[id])
    return <>
      <p>Input: {edge.input} teams. This scene uses its own fixed input.</p>
      <RoundTable run={edge} />
      <p role="status">Answer: {edge.result}</p>
    </>
  }

  if (id === 'input-output') return <>
    <p>Input: the number of teams, <strong>{run?.input}</strong>. Output: the number of matches.</p>
  </>

  if (id === 'expected-answer') return <>
    <p>Expected answer for {run?.input} teams: <strong>{run ? run.result : 0}</strong> matches.</p>
    {run && <RoundTable run={run} />}
  </>

  if (id === 'input-range') return <>
    <p>The input is a single whole number n with 1 ≤ n ≤ 200.</p>
    <p>Current input: <strong>{run?.input}</strong> teams.</p>
  </>

  if (id === 'one-loss-per-match') return <>
    <p>Each match removes one team. Starting from {run?.input} teams, the rule leaves {run ? run.input - 1 : 0} matches.</p>
  </>

  if (id === 'exact-count') return <>
    <p>Each round adds its pairs to the total, so the result is a whole number with no estimate.</p>
    {run && <RoundTable run={run} />}
  </>

  if (['losses-count', 'rounds-halve', 'bye-carries', 'round-simulation', 'one-team-at-a-time', 'closed-form', 'chosen-strategy'].includes(id)) return <>
    <p>{getLearningSteps({ scene, run })[0].narration}</p>
    {run && id !== 'closed-form' && <RoundTable run={run} />}
  </>

  if (['start', 'round', 'advance', 'done'].includes(id)) {
    const frames = run ? run.frames.filter(frame => frame.phase === id) : []
    if (!frames.length) return <p role="status">This input has no {id} step.</p>
    return <ol>{frames.map((frame, k) => <li key={k}>Teams left {frame.snapshot.teams}, matches {frame.snapshot.matches}</li>)}</ol>
  }

  return <p>{scene.title}</p>
}
