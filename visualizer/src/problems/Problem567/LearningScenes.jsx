// Guided-story scenes for Problem 567. Every beat is one frame of the real trace from algorithm.js.
import { buildTrace } from './algorithm.js'

const PHASE_SCENES = {
  reject: ['reject'],
  initialize: ['initialize'],
  check: ['check', 'match'],
  expand: ['expand'],
  shrink: ['shrink'],
  match: ['match'],
  done: ['done'],
}

// The text for one frame. Each sentence names the letters or indices the frame changed.
function narrate(frame, s1, s2) {
  const k = s1.length
  const [lo, hi] = frame.window ?? [null, null]
  const slice = lo === null ? '' : s2.slice(lo, hi)
  switch (frame.phase) {
    case 'reject':
      return { title: 'Too long to fit', narration: `s1 has ${k} letters and s2 has ${s2.length}. No window of s2 can be that long, so the answer is false.` }
    case 'initialize':
      if (frame.window && frame.window[0] === 0 && frame.window[1] === 0) {
        return { title: 'Count the target', narration: `Count how many of each letter s1 needs. This target stays fixed while the window moves.` }
      }
      return { title: 'Count the first window', narration: `Count the letters of the first ${k}-letter window, "${slice}". Its counts are compared with the target next.` }
    case 'check':
      if (frame.found) return { title: 'Counts agree', narration: `The counts for "${slice}" match the target, so this window is a rearrangement of s1.` }
      return { title: 'Counts differ', narration: `The window "${slice}" still has different counts from s1, so keep sliding.` }
    case 'expand':
      return { title: 'Add on the right', narration: `The window takes in '${s2[frame.enter]}' at index ${frame.enter}. Its count is now ${frame.have[s2[frame.enter]] ?? 0}.` }
    case 'shrink':
      return { title: 'Drop on the left', narration: `'${s2[frame.leave]}' at index ${frame.leave} leaves, so the window stays ${k} letters long. It is now "${slice}".` }
    case 'match':
      return { title: 'Match found', narration: `The window "${slice}" has exactly the letters of s1, so the function returns true.` }
    case 'done':
      return { title: 'Finished', narration: frame.found ? `A window matched, so the answer is true.` : `Every window was checked and none matched, so the answer is false.` }
    default:
      return { title: frame.phase, narration: frame.message ?? '' }
  }
}

// Beats for one scene. Each beat carries the trace frame it was built from.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run) return []
  const { s1, s2 } = run.input
  const wanted = PHASE_SCENES[scene.id]
  const frames = run.frames.filter(frame => !wanted || wanted.includes(frame.phase))
  if (!frames.length) return [{ title: scene.title ?? 'Not needed', narration: 'This input does not reach this operation, because the answer is decided earlier.', frame: null }]
  return frames.map(frame => ({ ...narrate(frame, s1, s2), frame }))
}

// Window view: each letter of s2 is a cell. The window is green, the entering and leaving letters are marked.
function WindowStrip({ s2, frame }) {
  const [lo, hi] = frame.window ?? [-1, -1]
  return (
    <div role="img" aria-label="s2 with the current window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {[...s2].map((letter, i) => {
        const inside = i >= lo && i < hi
        const matched = frame.found && frame.matchStart !== null && i >= frame.matchStart && i < frame.matchStart + (hi - lo)
        const background = matched ? 'color-mix(in srgb, var(--success) 35%, var(--surface2))' : inside ? 'color-mix(in srgb, var(--accent, #10b981) 22%, var(--surface2))' : 'var(--surface)'
        const tag = i === frame.enter ? 'in' : i === frame.leave ? 'out' : ''
        return (
          <div key={i} style={{ minWidth: 34, padding: '4px 6px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: inside ? '2px solid var(--accent, #10b981)' : '1px solid var(--border)', background, opacity: inside ? 1 : 0.6 }}>
            <div>{letter}</div>
            <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{tag || i}</small>
          </div>
        )
      })}
    </div>
  )
}

function CountTable({ need, have }) {
  const letters = [...new Set([...Object.keys(need ?? {}), ...Object.keys(have ?? {})])].sort()
  if (!letters.length) return <p>No letters counted yet.</p>
  return (
    <table aria-label="Letter counts">
      <thead><tr><th>Letter</th>{letters.map(letter => <th key={letter}>{letter}</th>)}</tr></thead>
      <tbody>
        <tr><th>need (s1)</th>{letters.map(letter => <td key={letter}>{need?.[letter] ?? 0}</td>)}</tr>
        <tr><th>have (window)</th>{letters.map(letter => <td key={letter}>{have?.[letter] ?? 0}</td>)}</tr>
      </tbody>
    </table>
  )
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const { s2 } = run.input
  return (
    <>
      {frame.window ? <WindowStrip s2={s2} frame={frame} /> : <p>The window is not placed yet.</p>}
      <CountTable need={frame.need} have={frame.have} />
      {frame.compare && <p>Letters off in the window: <strong>{frame.compare.left.value}</strong>. {frame.compare.verdict}</p>}
      <p role="status">{beat?.narration ?? ''}</p>
    </>
  )
}
