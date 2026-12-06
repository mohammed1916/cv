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

// The positive integers 1 to top as a number line. Filled cells are in arr, hollow cells are missing.
// The k-th missing value is outlined as the answer, and the mid entry's value is highlighted when given.
function NumberLine({ arr, k, midValue, answer }) {
  const top = Math.max(answer ?? 0, arr.at(-1), k + arr.length) + 1
  const cells = []
  let missingSeen = 0
  for (let v = 1; v <= top; v++) {
    const present = arr.includes(v)
    if (!present) missingSeen++
    const isAnswer = answer !== undefined && v === answer
    const isMid = midValue !== undefined && v === midValue
    cells.push(<span key={v} aria-label={`${v} ${present ? 'in arr' : `missing number ${missingSeen}`}`} style={{
      width: 26, textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, padding: '3px 0',
      border: `${isAnswer || isMid ? 2 : 1}px solid ${isAnswer ? 'var(--primary)' : 'var(--border)'}`,
      background: present ? 'var(--surface2)' : 'transparent', color: 'var(--text)', opacity: present ? 0.6 : 1,
      fontWeight: isAnswer || isMid ? 700 : 400,
    }}>
      {v}
      <small style={{ display: 'block', fontSize: 9 }}>{present ? 'in arr' : `#${missingSeen}`}</small>
    </span>)
  }
  return <figure aria-label="Positive integers, with array entries and missing numbers" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>{cells}</div>
    <figcaption>Missing numbers are numbered from 1. The k-th missing number, for k = {k}, is the answer.</figcaption>
  </figure>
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
      <NumberLine arr={edge.arr} k={edge.k} answer={result} />
      <p>For k = {edge.k}, the answer is {result}.</p>
    </>
  }

  if (id.startsWith('impl-') && beat?.step) {
    const { lo, hi, mid, missing } = beat.step.snapshot
    const midValue = mid !== null && mid !== undefined ? arr[mid] : undefined
    return <>
      <ArrayStrip arr={arr} lo={lo} hi={hi} mid={mid} />
      <NumberLine arr={arr} k={k} midValue={midValue} />
      <p>Window: [{lo}, {hi}){mid !== null && mid !== undefined ? `, middle ${mid}` : ''}.</p>
      {missing !== null && missing !== undefined && <p>Missing count at the middle: {midValue} - ({mid} + 1) = {missing}, compared with k = {k}.</p>}
    </>
  }

  if (id.startsWith('intuition-') || id.startsWith('req-')) return <>
    <ArrayStrip arr={arr} />
    <NumberLine arr={arr} k={k} />
  </>

  if (id === 'expected-answer') return <>
    <NumberLine arr={arr} k={k} answer={run.result} />
    <p role="status">The answer for this input is {run.result}.</p>
  </>

  return null
}
