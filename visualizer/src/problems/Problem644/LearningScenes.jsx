// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
// Scene ids: 'bracket' (the starting range), 'check' (one guess per halving), 'done' (the final answer).

const REACHABLE = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const UNREACHABLE = 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))'

const SCENE_PHASE = { bracket: 'start', check: 'check', done: 'done' }

// Pure data for the story: one beat per matching trace frame. Narration is written from the frame's numbers.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run) return []
  const phase = SCENE_PHASE[scene.id]
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : run.frames
  if (!frames.length) return []
  return frames.map(frame => ({ title: scene.title, narration: narrate(frame, run), frame }))
}

function narrate(frame, run) {
  const k = run.input.k
  if (frame.phase === 'start') {
    return `Before any guess, the answer must sit between the smallest value ${frame.lo} and the largest value ${frame.hi}. The first guess is the midpoint of that range.`
  }
  if (frame.phase === 'done') {
    return `All halvings are finished. The range is now about ${frame.lo.toFixed(4)} to ${frame.hi.toFixed(4)}, and the low end is the highest average that passed every check.`
  }
  const guess = frame.mid.toFixed(4)
  const shift = frame.compare.left.value
  if (frame.feasible) {
    return `Guess ${guess}: subtract it from every value and look for a run of at least ${k} values whose shifted sum is not negative. The best such run reaches ${shift}, so the guess is reachable and the low end rises.`
  }
  return `Guess ${guess}: the best run of at least ${k} values has shifted sum ${shift}, which is negative. No run reaches this average, so the high end drops.`
}

// Number line showing the bracket [lo, hi], with the probe marked and coloured by its verdict.
function Bracket({ lo, hi, probe, verdict, min, max }) {
  const span = max - min || 1
  const at = v => `${(((v - min) / span) * 100).toFixed(2)}%`
  return <div role="img" aria-label={`Answer range from ${lo.toFixed(4)} to ${hi.toFixed(4)}`}
    style={{ position: 'relative', height: 36, margin: '12px 0', border: '1px solid var(--border)', background: 'var(--surface)' }}>
    <div style={{ position: 'absolute', top: 0, bottom: 0, left: at(lo), width: `calc(${at(hi)} - ${at(lo)})`, background: 'color-mix(in srgb, var(--accent, #0f766e) 25%, var(--surface2))' }} />
    {probe !== null && <div style={{ position: 'absolute', top: 0, bottom: 0, left: at(probe), width: 3, marginLeft: -1, background: verdict ? 'var(--success)' : 'var(--danger, #c0392b)' }} />}
  </div>
}

// The values with the probe applied: each value minus the guess, so the sign of each cell shows its contribution.
function ShiftedValues({ values, guess }) {
  return <div role="img" aria-label="Values minus the guess" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {values.map((value, i) => {
      const shifted = value - guess
      return <div key={i} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background: shifted >= 0 ? REACHABLE : UNREACHABLE }}>
        <div>{value}</div>
        <small style={{ display: 'block', color: 'var(--text-muted)' }}>{shifted.toFixed(2)}</small>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const values = run.nums
  const min = Math.min(...values), max = Math.max(...values)
  return <>
    <Bracket lo={frame.lo} hi={frame.hi} probe={frame.mid} verdict={frame.feasible} min={min} max={max} />
    <p role="status">Answer range [{frame.lo.toFixed(4)}, {frame.hi.toFixed(4)}]</p>
    {frame.mid !== null && <>
      <p>Guess {frame.mid.toFixed(4)}: {frame.feasible ? 'reachable' : 'not reachable'}</p>
      <ShiftedValues values={values} guess={frame.mid} />
      {frame.compare && <p>Best shifted run: <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.value}</p>}
    </>}
    {frame.phase === 'done' && <p>Answer: <strong>{run.result.toFixed(4)}</strong></p>}
  </>
}
