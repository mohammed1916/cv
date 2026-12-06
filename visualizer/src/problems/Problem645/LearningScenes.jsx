// Guided-story scenes for Problem 645. Every beat points at a real frame from buildTrace(), so the
// picture always matches the counters the solver actually produced.
import { buildTrace } from './algorithm'

const SEEN = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const DUP = 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))'
const GAP = 'color-mix(in srgb, var(--accent, #0d9488) 25%, var(--surface2))'

// First frame index that satisfies the predicate, or -1.
function firstIndex(frames, predicate) {
  return frames.findIndex(predicate)
}

// Build the story beats from the trace. Each beat keeps the frame it draws from.
export function getLearningSteps({ scene, run } = {}) {
  if (!run?.frames?.length) return []
  const frames = run.frames
  const n = run.input.length
  const readFrames = frames.filter(f => f.phase === 'count')
  const dupAt = firstIndex(frames, f => f.phase === 'count' && f.counts[f.value] === 2)
  const missingAt = firstIndex(frames, f => f.phase === 'scan' && f.missing !== null && f.value === f.missing)
  const doneAt = frames.length - 1
  const beats = [
    {
      title: 'Set up one counter per value',
      narration: `Before reading anything, make ${n} counters, one for each value from 1 to ${n}. They all start at zero, so nothing has been seen yet.`,
      frame: frames[0],
    },
    {
      title: 'Read the damaged array',
      narration: `Go through the array once. Each value read adds one to the counter with that number. This first reading is ${readFrames[0].value}.`,
      frame: readFrames[0],
    },
  ]
  if (dupAt !== -1) {
    const f = frames[dupAt]
    beats.push({
      title: 'A counter reaches two',
      narration: `Reading ${f.value} makes its counter two. A value that is seen twice is the repeated one, so ${f.value} is the duplicate.`,
      frame: f,
    })
  }
  if (missingAt !== -1) {
    const f = frames[missingAt]
    beats.push({
      title: 'A counter is still zero',
      narration: `Checking the counters from 1 upward, ${f.value} has a counter of zero. Nothing in the array ever equaled ${f.value}, so it is the missing value.`,
      frame: f,
    })
  }
  beats.push({
    title: 'Return the pair',
    narration: `Every counter has now been checked. The answer is the duplicate ${run.result[0]} followed by the missing ${run.result[1]}.`,
    frame: frames[doneAt],
  })
  return beats
}

export default function SetMismatchScene({ beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return <p role="status">Enter valid input to see this scene.</p>
  const values = frame.counts.slice(1)
  return <>
    <div role="img" aria-label="Counters for values 1 to n" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {values.map((count, i) => {
        const v = i + 1
        const isDup = frame.duplicate === v
        const isMissing = frame.missing === v
        const background = isDup ? DUP : isMissing ? GAP : count > 0 ? SEEN : 'var(--surface)'
        return <div key={v} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background, outline: frame.value === v ? '2px solid var(--text)' : 'none' }}>
          <div>{v}</div>
          <small style={{ display: 'block', fontWeight: 700 }}>{count}</small>
        </div>
      })}
    </div>
    <p>{frame.phase === 'done' ? `Duplicate ${frame.duplicate}, missing ${frame.missing}.` : frame.value === null ? 'Counting starts.' : `Current value: ${frame.value}`}</p>
  </>
}
