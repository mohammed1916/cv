// Scene pictures for the guided story. Each picture is drawn from the same run the walkthrough uses,
// or from the scene's own edge input when the scene is an edge case.
import { getLearningSteps, edgeExamples, edgeRun } from './learningSteps.js'

export { getLearningSteps }

function CountTable({ seen }) {
  const keys = Object.keys(seen ?? {}).map(Number).sort((a, b) => a - b)
  if (!keys.length) return <p>The count table is empty.</p>
  return <table className="guided-table">
    <thead><tr><th>Earlier value</th><th>Count</th></tr></thead>
    <tbody>{keys.map(k => <tr key={k}><td>{k}</td><td>{seen[k]}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (edgeExamples[id]) {
    const own = edgeRun(id)
    const matches = own.frames.filter(frame => frame.phase === 'powers' && frame.matches.length)
    return <>
      <p>Input: <code>{edgeExamples[id]}</code></p>
      {matches.length
        ? <ul aria-label="Matches found">{matches.map((frame, k) => <li key={k}>{frame.message}</li>)}</ul>
        : <p role="status">No pair in this input forms a positive power of two.</p>}
      <output aria-label="Answer">Answer: {own.result}</output>
    </>
  }

  if (['meal', 'powers', 'record', 'result'].includes(id)) {
    const phase = { meal: 'meal', powers: 'powers', record: 'record', result: 'done' }[id]
    const frames = run?.frames.filter(frame => frame.phase === phase) ?? []
    const latest = frames.at(-1)
    return <>
      <p role="status">{latest?.message ?? 'Nothing to show for this step.'}</p>
      <CountTable seen={latest?.snapshot.seen} />
      <p>Pairs so far: {latest?.snapshot.pairs ?? 0}</p>
    </>
  }

  const [beat] = getLearningSteps({ scene, run })
  return <p>{beat?.narration ?? scene.title}</p>
}
