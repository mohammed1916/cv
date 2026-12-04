import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, EDGE_SCENE_EXAMPLE } from './learningSteps.js'

export { getLearningSteps }

// Edge scenes show their authored example and the solver's answers for it. Implementation scenes list their trace frames.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const exampleKey = EDGE_SCENE_EXAMPLE[scene.id]
  const example = exampleKey ? EDGE_EXAMPLES[exampleKey] : null
  const exampleRun = example ? buildTrace(parseInput(example.input)) : null
  const implFrames = run && scene.id.startsWith('impl-') ? run.frames.filter(f => f.phase === { 'impl-start': 'start', 'impl-join': 'join', 'impl-answer': 'answer', 'impl-done': 'done' }[scene.id]) : []
  return <>
    {beats.map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {exampleRun && <table className="guided-table" aria-label="Edge example">
      <thead><tr><th>Query</th><th>p</th><th>q</th><th>limit</th><th>Answer</th></tr></thead>
      <tbody>{exampleRun.input.queries.map(([p, q, limit], j) => <tr key={j}>
        <td>{j + 1}</td><td>{p}</td><td>{q}</td><td>{limit}</td><td>{String(exampleRun.result[j])}</td>
      </tr>)}</tbody>
    </table>}
    {implFrames.length > 0 && <ol aria-label="Trace frames for this step">
      {implFrames.map((f, i) => <li key={i}>{f.message}</li>)}
    </ol>}
  </>
}
