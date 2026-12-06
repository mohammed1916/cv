// Scenes for the guided story. Edge cases show their authored example; implementation scenes show the trace digits.
import { getLearningSteps } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Explains the limit for the position the frame filled (index into the five-character HH:MM string).
const CAP_TEXT = {
  0: 'Hour tens: 2 is allowed only if the hour units digit can be 0 to 3, otherwise the largest is 1.',
  1: 'Hour units: after a 2 the limit is 3, otherwise the limit is 9.',
  3: 'Minute tens: minutes stop at 59, so the limit is 5.',
  4: 'Minute units: the limit is 9.',
}

// A clock face: each character is a cell. The cell the frame just filled is highlighted and
// the other hidden cells stay marked with ?, so the state matches the code line that ran.
function ClockCells({ digits, at = -1, label }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
    {[...digits].map((c, i) => {
      const hot = i === at
      return <span key={i} style={{
        minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
        background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{c}</span>
    })}
  </div>
}

// Shows the digit range the hidden position can take, from 0 up to its largest allowed value.
function RangeBar({ max }) {
  return <div aria-label="Largest allowed digit" style={{ display: 'flex', gap: 2, fontFamily: 'monospace', fontSize: 12 }}>
    {Array.from({ length: 10 }, (_, d) => <span key={d} style={{
      width: 18, textAlign: 'center', borderRadius: 4, padding: '2px 0',
      background: d <= max ? 'var(--surface2)' : 'transparent', color: d === max ? 'var(--primary)' : 'var(--text)',
      fontWeight: d === max ? 700 : 400, border: '1px solid var(--border)',
    }}>{d}</span>)}
  </div>
}

export default function LearningScenes({ scene, beat }) {
  const step = beat?.step
  const at = step && step.index >= 0 ? step.index : -1
  const shown = step ? step.snapshot.t.join('') : beat?.example?.input?.replace(/"/g, '')
  const chosen = at >= 0 ? Number(step.snapshot.t[at]) : null

  return <section aria-label={scene.title} style={{ display: 'grid', gap: 10, justifyItems: 'start' }}>
    <p>{beat?.narration}</p>
    {beat?.example && <output aria-label="Example result" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <span style={chip}>{beat.example.input}</span><span>→</span><span style={chip}>{beat.example.result}</span>
    </output>}
    {shown && <ClockCells digits={shown} at={at} label="Clock digits" />}
    {step && at >= 0 && <>
      <p>{CAP_TEXT[at]}</p>
      <RangeBar max={chosen} />
    </>}
  </section>
}
