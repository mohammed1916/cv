// Scenes for the guided story. Every picture is drawn from a frame of the same trace the walkthrough uses,
// so the numbers shown here match the step view. Beats are chosen from real frames, not invented ones.

const CURRENT = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const PAST = 'var(--surface)'
const MATCH = 'color-mix(in srgb, var(--warning, #f59e0b) 35%, var(--surface2))'

const PHASE_TITLES = {
  init: 'Start with the empty prefix',
  add: 'Add the next number',
  check: 'Look up the missing prefix',
  store: 'Remember the new prefix',
  done: 'Count is complete',
}

// Pick the frames a learner should see: the start, the first pass over each of the first few numbers,
// every lookup that found a match, and the final frame. A long input is not replayed one frame at a time.
export function getLearningSteps({ scene, run } = {}) {
  if (!run || !Array.isArray(run.frames)) return []
  const { frames } = run
  const chosen = []
  frames.forEach((frame, position) => {
    const firstPasses = frame.index >= 0 && frame.index < 3
    const isMatch = frame.phase === 'check' && frame.found > 0
    if (frame.phase === 'init' || frame.phase === 'done' || firstPasses || isMatch) chosen.push({ frame, position })
  })
  return chosen.map(({ frame, position }) => ({
    title: frame.phase === 'check' && frame.found > 0
      ? `Found ${frame.found} earlier prefix${frame.found === 1 ? '' : 'es'} equal to ${frame.need}`
      : `Step ${position + 1}: ${PHASE_TITLES[frame.phase] ?? frame.phase}`,
    narration: frame.why,
    frame,
  }))
}

// One prefix-sum map entry. The key the lookup needs is outlined so the match is visible.
function MapEntry({ prefix, times, isNeed }) {
  return <span style={{ padding: '4px 8px', fontFamily: 'monospace', border: isNeed ? '2px solid var(--warning, #f59e0b)' : '1px solid var(--border)', background: isNeed ? MATCH : 'var(--surface)', color: 'var(--text)', borderRadius: 4 }}>
    {prefix} ×{times}
  </span>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame || !run) return <p role="status">Enter valid input to see this scene.</p>
  const { nums, k } = run.input
  const lookingUp = frame.phase === 'check'
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <p>Target k = <strong>{k}</strong>. Running prefix sum: <strong>{frame.prefix}</strong>.</p>
    <div role="img" aria-label="Numbers with the current position" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {nums.map((value, position) => {
        const current = position === frame.index
        const past = frame.index >= 0 && position < frame.index
        return <span key={position} style={{ minWidth: 40, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', color: 'var(--text)', border: current ? '2px solid #22c55e' : '1px solid var(--border)', background: current ? CURRENT : PAST, opacity: past ? 0.55 : 1, borderRadius: 4 }}>
          <div>{value}</div>
          <small style={{ color: 'var(--text-muted)' }}>{position}</small>
        </span>
      })}
    </div>
    {lookingUp && <p>Need {frame.prefix} − {k} = <strong>{frame.need}</strong>. Earlier occurrences: <strong>{frame.found}</strong>.</p>}
    <div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Prefix sum → times seen</div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {frame.seen.map(([key, times]) => <MapEntry key={key} prefix={key} times={times} isNeed={lookingUp && key === frame.need} />)}
      </div>
    </div>
    <p role="status">Count so far: <strong>{frame.count}</strong></p>
  </div>
}
