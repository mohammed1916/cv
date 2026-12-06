import { getLearningSteps, groupIndex, TRACE_PHASE } from './learningSteps.js'

export { getLearningSteps }

const cell = (extra = {}) => ({
  minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', ...extra,
})
const hot = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// Digits of the input as cells, left to right. Each cell is tinted by its group counted from the right,
// so the dots in the output land on the tint changes. An optional index is marked with a pointer below it.
function DigitRow({ digits, at = -1, placedFrom = -1 }) {
  return <div aria-label="Digits" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {digits.split('').map((d, i) => <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <span className="guided-learning__piece" data-tone={`g${groupIndex(digits.length, i)}`}
        style={cell(i === at ? hot : (placedFrom >= 0 && i >= placedFrom ? { opacity: 0.55 } : {}))}>{d}</span>
      <small aria-hidden="true" style={{ height: 14 }}>{i === at ? 'read' : ''}</small>
    </div>)}
  </div>
}

// The output built so far, with dots shown as separate chips so a new dot is easy to spot.
function OutputChips({ out }) {
  if (!out) return <p>Output so far: <code aria-label="Output so far">empty</code></p>
  return <div aria-label="Output so far" style={{ display: 'flex', gap: 3, alignItems: 'center', margin: '6px 0' }}>
    <span>Output so far:</span>
    {[...out].map((ch, i) => ch === '.'
      ? <span key={i} aria-label="Dot" style={cell({ ...hot, minWidth: 14, padding: '4px 2px' })}>.</span>
      : <span key={i} style={cell({ minWidth: 18, padding: '4px 3px' })}>{ch}</span>)}
  </div>
}

// The counter of digits read since the last dot, shown as three slots, so the moment a group closes is visible.
function GroupCounter({ count }) {
  const filled = count === 0 ? 0 : (count % 3 === 0 ? 3 : count % 3)
  return <div aria-label="Digits in current group" style={{ display: 'flex', gap: 4, alignItems: 'center', margin: '6px 0' }}>
    <span>Group slots filled:</span>
    {[0, 1, 2].map(slot => <span key={slot} style={cell({ minWidth: 18, padding: '3px 4px', ...(slot < filled ? hot : {}) })}>{slot < filled ? '1' : ' '}</span>)}
    <small>{count} digit{count === 1 ? '' : 's'} read in total</small>
  </div>
}

// One trace frame as a picture: the pointer, the cells already placed, the counter and the output.
function TraceFrame({ frame, digits }) {
  const snap = frame.snapshot
  return <figure style={{ margin: '8px 0' }}>
    <DigitRow digits={digits} at={snap.index} placedFrom={snap.index >= 0 ? snap.index + 1 : -1} />
    <GroupCounter count={snap.count} />
    <OutputChips out={snap.out} />
  </figure>
}

// Each scene shows its narration. Trace scenes add one picture per matching frame, drawn from that frame's snapshot.
export default function LearningScenes({ scene, run }) {
  const digits = String(run.input)
  const beats = getLearningSteps({ scene, run })
  const isTrace = Boolean(TRACE_PHASE[scene.id])
  return <>
    {beats.map((beat, k) => <div key={k}>
      <p>{beat.narration}</p>
      {isTrace && beat.step && <TraceFrame frame={beat.step} digits={digits} />}
    </div>)}
    {!isTrace && <DigitRow digits={digits} />}
    {isTrace && !beats[0]?.step && <DigitRow digits={digits} />}
  </>
}
