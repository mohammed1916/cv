import { EDGE_EXAMPLES, PHASE_SCENES, facts } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Letter tallies for both words, the same table the normal visual draws.
function Tallies({ word1, word2 }) {
  const { table } = facts(word1, word2)
  return <table className="guided-table">
    <thead><tr><th>Letter</th><th>word1</th><th>word2</th></tr></thead>
    <tbody>{table.map(row => <tr key={row.letter}>
      <td>{row.letter}</td><td>{row.in1}</td><td>{row.in2}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id in EDGE_EXAMPLES) {
    const edge = EDGE_EXAMPLES[id]
    return <>
      <p>Edge input: word1 = "{edge.word1}", word2 = "{edge.word2}".</p>
      <Tallies word1={edge.word1} word2={edge.word2} />
      <p role="status">Result: {edge.result ? 'close' : 'not close'}</p>
    </>
  }
  if (!run) return null
  const { word1, word2 } = run.input
  if (id in PHASE_SCENES) {
    const frame = run.frames.filter(f => f.phase === PHASE_SCENES[id]).at(-1)
    return <>
      {frame ? <p role="status">{frame.message}</p> : <p>This step does not run for this pair.</p>}
      <Tallies word1={word1} word2={word2} />
    </>
  }
  return <>
    <p>word1 = "{word1}", word2 = "{word2}"</p>
    <Tallies word1={word1} word2={word2} />
  </>
}
