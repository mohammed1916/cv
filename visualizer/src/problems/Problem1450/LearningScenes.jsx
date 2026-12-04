// Scenes for the guided story. Pictures come from the same trace the walkthrough uses,
// except requirement scenes, which show their own fixed input.
import { edgeExamples, runFor, implementationPhases } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

function Students({ run, current = -1 }) {
  const { start, end, query } = run.input
  return <table className="guided-table">
    <thead><tr><th>Student</th><th>Start</th><th>End</th><th>Busy at {query}?</th></tr></thead>
    <tbody>{start.map((s, i) => {
      const busy = s <= query && query <= end[i]
      return <tr key={i} data-current={i === current ? 'yes' : undefined}>
        <td>{i}</td><td>{s}</td><td>{end[i]}</td><td>{busy ? 'yes' : 'no'}</td>
      </tr>
    })}</tbody>
  </table>
}

const Formula = () => <code>start &lt;= query &amp;&amp; query &lt;= end</code>

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id

  if (edgeExamples[id]) {
    const edge = runFor(scene, run)
    return <>
      <Students run={edge} />
      <p role="status">Answer for this input: {edge.result}</p>
    </>
  }

  if (implementationPhases[id]) {
    const step = beat?.step
    return <>
      <Students run={run} current={step?.snapshot?.current ?? -1} />
      {step && <p role="status">Count so far: {step.snapshot.count}</p>}
    </>
  }

  if (id === 'problem-io') return <>
    <Students run={run} />
    <p role="status">Answer for this input: {run.result}</p>
  </>

  if (id === 'intuition-predicate') return <p><Formula /></p>

  if (id === 'alt-difference-array') return <p>Time line of length up to 100 with one +1 and one -1 per student.</p>

  if (id === 'chosen-single-pass') return <p>One counter, one loop, O(n) time, O(1) space.</p>

  return null
}
