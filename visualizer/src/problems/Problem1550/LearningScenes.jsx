// Scenes for the guided story. Pictures use the same run and trace frames as the walkthrough.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm'
import { EDGE_EXAMPLES, IMPLEMENTATION_PHASES } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Highlights the run window ending at the current index, using the frame's run length.
function windowRole(index, length) {
  return i => {
    if (length <= 0 || index < 0) return ''
    const l = index - length + 1
    if (i < l || i > index) return ''
    if (i === l && i === index) return 'l and r'
    return i === l ? 'l' : i === index ? 'r' : 'in run'
  }
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const isImpl = id in IMPLEMENTATION_PHASES
  const arr = EDGE_EXAMPLES[id] ?? run?.input ?? []
  const result = buildTrace(arr).result

  if (isImpl) {
    const step = beat?.step
    const snap = step?.snapshot ?? {}
    const index = snap.index ?? -1
    return <>
      <IndexedSequence label="Values, left to right" length={run.input.length} valueAt={i => run.input[i]} active={index} roleAt={windowRole(index, snap.run ?? 0)} />
      <p role="status">{step?.message ?? 'No trace step matches this phase for the current input.'}</p>
    </>
  }

  if (id === 'problem-output' || id === 'select-counter') {
    return <p>{id === 'problem-output' ? 'True when three neighbouring values are all odd, otherwise false.' : 'One counter, one pass, early stop at three.'}</p>
  }

  return <>
    <IndexedSequence label="Example values" length={arr.length} valueAt={i => arr[i]} active={-1} roleAt={() => ''} />
    <p role="status">Answer for this example: {result ? 'true' : 'false'}.</p>
  </>
}
