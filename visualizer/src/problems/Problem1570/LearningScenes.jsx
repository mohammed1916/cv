// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, edgeExamples } from './learningSteps'

export { getLearningSteps }

function VectorTable({ a, b }) {
  return <table className="guided-table">
    <thead><tr><th>Index</th><th>a</th><th>b</th><th>a[i] × b[i]</th></tr></thead>
    <tbody>{a.map((v, i) => <tr key={i}>
      <td>{i}</td><td>{v}</td><td>{b[i]}</td><td>{v * b[i]}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const beats = getLearningSteps({ scene, run })

  if (edgeExamples[id]) {
    const input = edgeExamples[id]
    return <>
      {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
      <VectorTable a={input.a} b={input.b} />
    </>
  }
  if (id === 'input-output' || id === 'expected-answer') {
    return <>
      {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
      {run && <VectorTable a={run.input.a} b={run.input.b} />}
      {run && <p>Result for the current input: <strong>{run.result}</strong></p>}
    </>
  }
  return <>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
  </>
}
