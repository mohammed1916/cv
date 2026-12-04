// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { EDGE_EXAMPLES, PHASE_OF_SCENE } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

function ValueRow({ values, highlight }) {
  return <div className="guided-learning__pieces" aria-label="Array values">
    {values.map((value, i) => <Chip key={i} label={`${i}: ${value} (${i % 2 === 0 ? 'even' : 'odd'})`} tone={i === highlight ? 'current' : undefined} />)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const values = run.input

  if (id === 'input-output') return <>
    <p>The array has {values.length} values. The result is a single count.</p>
    <ValueRow values={values} />
    <p>The count is {run.result}.</p>
  </>

  if (id === 'expected-count') return <>
    <p>One deletion is tested per index, and the count is {run.result} for this input.</p>
  </>

  if (id === 'req-parity-shift') return <>
    <p>Deleting index 1 from this array moves every later value left.</p>
    <ValueRow values={values} highlight={1} />
  </>

  if (id === 'req-prefix-suffix' || id === 'intuition-flip-right-side') return <>
    <p>Left of the deletion keeps parity. Right of the deletion flips parity.</p>
    <ValueRow values={values} highlight={Math.min(2, values.length - 1)} />
  </>

  if (id === 'req-equal-sums') return <p>A fair deletion needs the new even-index sum and new odd-index sum to match.</p>

  if (id === 'req-count-each-index') return <p>The count is {run.result} for this array, one per fair index.</p>

  if (id === 'req-value-range') return <p>Values must be whole numbers from 1 to 100, and the array length must be from 1 to 20.</p>

  if (id === 'edge-single-value' || id === 'edge-uniform-odd' || id === 'edge-no-fair') {
    const key = { 'edge-single-value': 'single', 'edge-uniform-odd': 'uniformOdd', 'edge-no-fair': 'noFair' }[id]
    const example = EDGE_EXAMPLES[key]
    return <>
      <p>Example: {example.label}, values {JSON.stringify(example.input)}.</p>
      <ValueRow values={example.input} />
    </>
  }

  if (id === 'chosen-running-totals' || id === 'intuition-running-sums' || id === 'intuition-totals-once' || id.startsWith('alt-')) {
    return <p>Compare the work per index with the total work for the full array.</p>
  }

  if (PHASE_OF_SCENE[id]) {
    const phase = PHASE_OF_SCENE[id]
    const frames = run.frames.filter(frame => frame.phase === phase)
    return <>
      {frames.map((frame, k) => <p role="status" key={k}>{frame.message}</p>)}
      {frames.length === 0 && <p>No step in this phase for this input.</p>}
    </>
  }

  return <p>Count so far: {run.result}.</p>
}
