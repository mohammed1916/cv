// Scenes for the guided story. Pictures are drawn from the trace, so they match the walkthrough.
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_CASES, edgeExamples } from './learningSteps.js'

export { getLearningSteps }

function PrefixTable({ nums }) {
  const rows = buildTrace(nums).frames.filter(frame => frame.phase === 'inspect')
  return <table className="guided-table">
    <thead><tr><th>Step</th><th>Value</th><th>Running total</th></tr></thead>
    <tbody>{rows.map(frame => <tr key={frame.snapshot.index}>
      <td>{frame.snapshot.index + 1}</td><td>{nums[frame.snapshot.index]}</td><td>{frame.snapshot.total}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const step = beat?.step
  let picture = null
  if (EDGE_CASES[id]) picture = <PrefixTable nums={edgeExamples[id]} />
  else if (id === 'input-output' && run) picture = <PrefixTable nums={run.input} />
  else if ((id === 'running-total' || id === 'lowest-point') && run) picture = <PrefixTable nums={run.input} />
  return <>
    <p>{beat?.narration}</p>
    {picture}
    {step && <p role="status">Running total {step.snapshot.total} · lowest so far {step.snapshot.lowest}</p>}
  </>
}
