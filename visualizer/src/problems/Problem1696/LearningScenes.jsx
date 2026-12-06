// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, edgeExamples } from './learningSteps.js'

export { getLearningSteps }

const cell = (extra = {}) => ({
  minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', ...extra,
})
const hot = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// Input values with their indices. The current index i and the jump source are highlighted.
function InputRow({ nums, at = -1, from = -1, window }) {
  return <div aria-label="Input values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {nums.map((value, index) => {
      const inWindow = window && index >= window[0] && index <= window[1]
      const style = index === at ? hot : index === from ? { ...cell(), border: '2px solid var(--primary)' } : inWindow ? { ...cell(), background: 'var(--surface-alt, #eef)' } : {}
      return <span key={index} style={cell(style)}>
        <small>{index}</small><br />{value}
      </span>
    })}
  </div>
}

// The dp row. Only positions already computed (index <= i) show a value; later ones are blank.
function DpRow({ dp, upTo, at = -1, from = -1 }) {
  return <div aria-label="dp values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    <span style={{ alignSelf: 'center' }}>dp:</span>
    {dp.map((value, index) => {
      const known = index <= upTo
      const style = index === at ? hot : index === from ? { border: '2px solid var(--primary)' } : {}
      return <span key={index} style={cell(style)}>
        <small>{index}</small><br />{known ? value : '-'}
      </span>
    })}
  </div>
}

// The deque drawn front to back. Front is the best candidate; the front is read on each pick.
function DequeRow({ deque, dp }) {
  if (!deque.length) return <small>deque is empty</small>
  return <div aria-label="Deque" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <span>Deque (front on left):</span>
    {deque.map((index, pos) => <span key={`${index}-${pos}`} style={cell(pos === 0 ? hot : {})}>
      <small>idx {index}</small><br />{dp[index]}
    </span>)}
  </div>
}

// The sliding window of allowed sources for the current index.
function WindowBar({ window, n }) {
  if (!window) return null
  const [lo, hi] = window
  const cells = Array.from({ length: n }, (_, index) => index)
  return <div aria-label="Jump window" style={{ display: 'flex', gap: 3, margin: '4px 0' }}>
    {cells.map(index => <span key={index} style={{ width: 22, height: 8, borderRadius: 3,
      background: index >= lo && index <= hi ? 'var(--primary)' : 'var(--border)' }} />)}
    <small style={{ marginLeft: 6 }}>window {lo} to {hi}</small>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const { nums, k } = run.input
  const n = nums.length
  const edge = edgeExamples.find(example => example.id === scene.id)
  const step = beat?.step
  const snap = step?.snapshot
  const dp = snap?.dp ?? nums.map(() => 0)
  const upTo = step ? step.i ?? 0 : -1
  const at = step?.phase === 'pick' || step?.phase === 'push' ? step.i : step?.phase === 'start' ? 0 : -1
  const from = step?.phase === 'pick' ? step.from : -1

  return <>
    <p role="status">{beat?.narration}</p>
    <InputRow nums={nums} at={at} from={from} window={snap?.window} />
    <p>Window size k = {k}.</p>
    {step && <>
      <WindowBar window={snap?.window} n={n} />
      <DpRow dp={dp} upTo={upTo} at={at} from={from} />
      <DequeRow deque={snap.deque} dp={dp} />
    </>}
    {edge && <small>Edge example: {edge.label}.</small>}
  </>
}
