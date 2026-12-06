// Scenes for the guided story. Each beat points at a real frame from buildTrace, so the pictures match the solver.

const NEW = 'color-mix(in srgb, var(--accent, #0891b2) 30%, var(--surface2))'
const READ = 'color-mix(in srgb, var(--accent, #0891b2) 12%, var(--surface2))'
const GONE = 'color-mix(in srgb, var(--danger, #c0392b) 18%, var(--surface2))'
const total = list => list.reduce((a, b) => a + b, 0)

// The beat for one operation frame. prev is the frame just before it, so the narration can name the scores that were read.
function beatFor(frame, prev) {
  const before = prev?.stack ?? []
  const top = frame.stack[frame.stack.length - 1]
  switch (frame.phase) {
    case 'start':
      return { title: 'An empty record', narration: 'No score has been written yet. Each operation will be applied in order, and only the scores left at the end count toward the total.' }
    case 'score':
      return { title: `Write ${frame.op}`, narration: `${frame.op} is a plain number, so it goes on top of the record as a new score. The record now holds ${frame.stack.length} score${frame.stack.length === 1 ? '' : 's'}.` }
    case 'cancel': {
      const removed = frame.dropped[frame.dropped.length - 1]
      return { title: `C removes ${removed}`, narration: `C throws away the newest score, ${removed}. Because it leaves the stack, later doubles and sums can no longer see it. ${frame.stack.length} score${frame.stack.length === 1 ? '' : 's'} remain.` }
    }
    case 'double':
      return { title: `D doubles ${before[before.length - 1]}`, narration: `D reads only the top score, ${before[before.length - 1]}, and pushes twice that value, ${top}. Nothing underneath changes.` }
    case 'sum':
      return { title: `+ makes ${top}`, narration: `+ reads the two top scores, ${before[before.length - 2]} and ${before[before.length - 1]}, and pushes their sum ${top}. Both of those scores stay on the record.` }
    case 'done':
      return { title: `Total ${frame.result}`, narration: frame.stack.length ? `Every operation has been applied. Adding the ${frame.stack.length} surviving score${frame.stack.length === 1 ? '' : 's'} gives ${frame.result}.` : 'Every operation has been applied and nothing survived, so the total is 0.' }
    default:
      return { title: frame.phase, narration: frame.message }
  }
}

// One beat per trace frame: the empty start, every operation in order, then the total.
export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames
  if (!Array.isArray(frames) || frames.length === 0) return []
  return frames.map((frame, k) => ({ ...beatFor(frame, frames[k - 1]), frame }))
}

// The record drawn bottom to top as a row. New scores are tinted, scores that an operation read are lightly tinted,
// and the score just removed by C is shown struck out after the top.
function Record({ frame }) {
  const n = frame.stack.length
  const read = frame.phase === 'double' ? [n - 2] : frame.phase === 'sum' ? [n - 3, n - 2] : []
  const pushed = ['score', 'double', 'sum'].includes(frame.phase) ? n - 1 : -1
  const removed = frame.phase === 'cancel' ? frame.dropped[frame.dropped.length - 1] : undefined
  const cell = { minWidth: 48, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)' }
  return (
    <div role="img" aria-label="Score record, oldest on the left and newest on the right" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'end' }}>
      {n === 0 && removed === undefined && <em>empty record</em>}
      {frame.stack.map((value, i) => (
        <div key={i} style={{ ...cell, background: i === pushed ? NEW : read.includes(i) ? READ : 'var(--surface)', border: i === pushed ? '2px solid var(--text)' : cell.border }}>
          <div>{value}</div>
          <small style={{ display: 'block', color: 'var(--text-muted)' }}>{i === n - 1 ? 'top' : i}</small>
        </div>
      ))}
      {removed !== undefined && (
        <div style={{ ...cell, background: GONE, borderStyle: 'dashed' }}>
          <div style={{ textDecoration: 'line-through' }}>{removed}</div>
          <small style={{ display: 'block', color: 'var(--text-muted)' }}>removed</small>
        </div>
      )}
    </div>
  )
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run?.frames?.length) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  return (
    <>
      <p>Operation: <strong>{frame.op ?? (frame.phase === 'done' ? 'finished' : 'none yet')}</strong></p>
      <Record frame={frame} />
      {frame.phase === 'done'
        ? <p role="status">Total of the record: <strong>{frame.result}</strong></p>
        : <p>Sum of the record so far: <strong>{total(frame.stack)}</strong>. Code line {frame.activeLine}.</p>}
    </>
  )
}
