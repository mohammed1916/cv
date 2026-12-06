// Guided-story scenes for Problem 581. Every beat points at a real frame from the solver trace in algorithm.js.

const KEPT = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const MOVED = 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))'

// Selects the trace frames a reader needs: the start, each pass, every moment a boundary moves, and the result.
export function getLearningSteps({ run } = {}) {
  if (!run?.frames?.length) return []
  const beats = []
  const { frames } = run
  const n = run.input.length

  frames.forEach((frame, index) => {
    const previous = frames[index - 1]
    if (frame.phase === 'init') {
      beats.push({
        title: 'Set up the two boundaries',
        narration: `The array has ${n} values. Put the right boundary before the first index and the left boundary after the last one, so that nothing counts as out of place yet.`,
        frame,
      })
    } else if (frame.phase === 'scan_right' && frame.currentIndex === null && previous?.phase === 'init') {
      beats.push({
        title: 'Left-to-right pass',
        narration: 'Walk from the left. Keep the largest value seen so far. Any value that is smaller than that running maximum must be sorted, so it pushes the right boundary forward.',
        frame,
      })
    } else if (frame.phase === 'scan_right' && frame.compare && frame.compare.op === '<') {
      beats.push({
        title: `Index ${frame.currentIndex} moves the right boundary`,
        narration: `${frame.compare.left.label} is ${frame.compare.left.value}, below the running maximum ${frame.compare.right.value}. It is out of place, so right becomes ${frame.currentIndex}.`,
        frame,
      })
    } else if (frame.phase === 'scan_left' && frame.currentIndex === null && previous?.phase === 'scan_right') {
      beats.push({
        title: 'Right-to-left pass',
        narration: 'Now walk from the right, keeping the smallest value seen so far. A value larger than that running minimum must be sorted, so it pulls the left boundary back.',
        frame,
      })
    } else if (frame.phase === 'scan_left' && frame.compare && frame.compare.op === '>') {
      beats.push({
        title: `Index ${frame.currentIndex} moves the left boundary`,
        narration: `${frame.compare.left.label} is ${frame.compare.left.value}, above the running minimum ${frame.compare.right.value}. It is out of place, so left becomes ${frame.currentIndex}.`,
        frame,
      })
    } else if (frame.phase === 'found_bounds') {
      beats.push({
        title: 'Both boundaries are fixed',
        narration: frame.right === -1
          ? 'No value was smaller than a value before it, so right never moved. The array is already in order.'
          : `Both passes are finished. The span from index ${frame.left} to index ${frame.right} is the part that has to be sorted.`,
        frame,
      })
    } else if (frame.phase === 'done') {
      beats.push({
        title: 'Return the span length',
        narration: frame.result === 0
          ? 'With no unsorted span, the answer is 0.'
          : `The span length is right minus left plus one, which is ${frame.result}.`,
        frame,
      })
    }
  })
  return beats
}

// Values as cells. Kept indexes (between left and right) are green, the rest are dimmed.
// The current index is outlined, and the boundary markers show where right and left sit.
function ValueRow({ values, left, right, current }) {
  const hasWindow = right !== -1 && left !== null && left <= right
  return (
    <div role="img" aria-label="Array values with boundaries" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {values.map((value, i) => {
        const inSpan = hasWindow && i >= left && i <= right
        return (
          <div key={i} style={{
            minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
            color: 'var(--text)',
            border: i === current ? '2px solid var(--accent, #38bdf8)' : '1px solid var(--border)',
            background: inSpan ? KEPT : 'var(--surface)',
            opacity: hasWindow && !inSpan ? 0.6 : 1,
          }}>
            <div>{value}</div>
            <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>
              {i === current ? 'i' : ''}{i === right ? 'r' : ''}{i === left ? 'l' : ''}
            </small>
          </div>
        )
      })}
    </div>
  )
}

export default function LearningScenes({ beat, run: sceneRun }) {
  const run = sceneRun
  const frame = beat?.frame
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const { values, right, left, currentIndex, compare, maxSoFar, minSoFar } = frame
  const moved = Boolean(compare && (compare.op === '<' || compare.op === '>'))
  return (
    <>
      <ValueRow values={values} left={left} right={right} current={currentIndex} />
      <p>
        right = <strong>{right}</strong>, left = <strong>{left}</strong>
        {maxSoFar !== null && maxSoFar !== undefined && <> · running max = <strong>{maxSoFar}</strong></>}
        {minSoFar !== null && minSoFar !== undefined && <> · running min = <strong>{minSoFar}</strong></>}
      </p>
      {compare && <p>{compare.verdict}</p>}
      {moved && <p style={{ background: MOVED, padding: '2px 6px' }}>This index moved a boundary.</p>}
      {frame.done && <p role="status">Answer: <strong>{frame.result}</strong></p>}
    </>
  )
}
