// Scene visuals for the guided story. Narration lives in learningSteps.js.
import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// One cell per array entry: its value, its missing count, and the search window and midpoint when given.
function ArrayStrip({ arr, lo, hi, mid }) {
  return <div className="guided-learning__pieces" role="img" aria-label="Array entries with missing counts">
    {arr.map((value, i) => <span key={i} className="guided-learning__piece" data-tone={i === mid ? 'mid' : undefined}
      style={{ opacity: lo === undefined || (i >= lo && i < hi) ? 1 : 0.45, fontFamily: 'monospace' }}>
      {value} <small>missing {value - (i + 1)}</small> <small>index {i}</small>
    </span>)}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (!run) return null
  const { arr, k } = run.input

  if (id === 'input-output') return <>
    <p>arr has {arr.length} entries, and k = {k}.</p>
    <ArrayStrip arr={arr} />
  </>

  if (EDGE_EXAMPLES[id]) {
    const edge = EDGE_EXAMPLES[id]
    const { result } = buildTrace(edge)
    return <>
      <ArrayStrip arr={edge.arr} />
      <p>For k = {edge.k}, the answer is {result}.</p>
    </>
  }

  if (id.startsWith('impl-') && beat?.step) {
    const { lo, hi, mid } = beat.step.snapshot
    return <>
      <ArrayStrip arr={arr} lo={lo} hi={hi} mid={mid} />
      <p>Window: [{lo}, {hi}){mid !== null && mid !== undefined ? `, middle ${mid}` : ''}.</p>
    </>
  }

  if (id.startsWith('intuition-') || id.startsWith('req-')) return <ArrayStrip arr={arr} />

  if (id === 'expected-answer') return <p role="status">The answer for this input is {run.result}.</p>

  return null
}
