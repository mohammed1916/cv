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

// Shows the single run counter as three slots, filled up to the current run length, so the value 3 is visible as the stop point.
function RunCounter({ value }) {
  const slots = [1, 2, 3]
  return <div aria-label={`Odd run length ${value}`} style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '8px 0' }}>
    <span>Odd run</span>
    {slots.map(n => <span key={n} style={{ width: 28, height: 28, lineHeight: '28px', textAlign: 'center', border: '1px solid currentColor', borderRadius: 4, background: value >= n ? 'currentColor' : 'transparent', color: value >= n ? 'var(--bg, #fff)' : 'inherit' }}>{n}</span>)}
    <span>= {value}</span>
  </div>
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
    const input = run?.input ?? []
    return <>
      <IndexedSequence label="Values, left to right" length={input.length} valueAt={i => input[i]} active={index} roleAt={windowRole(index, snap.run ?? 0)} />
      <RunCounter value={snap.run ?? 0} />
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
