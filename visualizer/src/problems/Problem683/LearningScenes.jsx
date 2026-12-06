// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.

const PHASES = ['start', 'light', 'match', 'done']

// Picks the frames a scene should show. Phase scenes use the phase name, line scenes use the code line,
// and any other scene walks through every frame of the run.
function framesFor(run, scene) {
  const frames = run?.frames ?? []
  const id = String(scene?.id ?? '')
  const phase = PHASES.find(name => id === name || id.endsWith(`-${name}`))
  if (phase) return frames.filter(frame => frame.phase === phase)
  const lineMatch = id.match(/line-?(\d+)$/)
  if (lineMatch) {
    const line = Number(lineMatch[1])
    return frames.filter(frame => frame.activeLine === line)
  }
  return frames
}

const has = value => value !== null && value !== undefined

// The role of one bulb in a frame: the bulb lit today, a candidate partner, a cell inside the gap, or plain on/off.
function roleOf(frame, p, n) {
  if (frame.position === p) return 'today'
  if (frame.hit === p) return 'match'
  if (has(frame.left) && p === frame.left) return 'partner'
  if (has(frame.right) && p === frame.right) return 'partner'
  if (has(frame.position) && has(frame.left) && frame.hit !== null) {
    const lo = Math.min(frame.hit, frame.position), hi = Math.max(frame.hit, frame.position)
    if (p > lo && p < hi) return 'gap'
  }
  return frame.lit[p - 1] ? 'on' : 'off'
}

const ROLE_STYLE = {
  today: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  match: { background: 'color-mix(in srgb, var(--primary) 45%, transparent)', fontWeight: 700 },
  partner: { outline: '2px dashed var(--primary)' },
  gap: { background: 'var(--surface2)', borderStyle: 'dashed' },
  on: { background: 'color-mix(in srgb, #facc15 55%, transparent)' },
  off: { background: 'var(--surface)' },
}

// The row of bulbs in position order for one frame. Partners off the row edge are listed underneath.
function BulbRow({ frame, n, k }) {
  const offEdge = [frame.left, frame.right].filter(p => has(p) && (p < 1 || p > n))
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div role="list" aria-label="Bulbs in position order" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {Array.from({ length: n }, (_, i) => {
        const p = i + 1
        const role = roleOf(frame, p, n)
        return <span role="listitem" key={p} aria-label={`Bulb ${p} ${frame.lit[i] ? 'on' : 'off'}`} style={{
          minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '3px 4px', borderRadius: 6,
          border: '1px solid var(--border)', color: 'var(--text)', ...ROLE_STYLE[role],
        }}>
          {frame.lit[i] ? '●' : '○'}
          <small style={{ display: 'block', fontSize: 10 }}>{p}</small>
        </span>
      })}
    </div>
    {has(frame.position) && <small>
      Bulb {frame.position} is lit today. Partners sit {k + 1} steps away at {frame.left} and {frame.right}
      {offEdge.length ? ` (${offEdge.join(' and ')} off the row, skipped)` : ''}.
    </small>}
  </div>
}

// The comparison as the code tests it, with its verdict.
function CompareBox({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} ({compare.left.value}) {compare.op} {compare.right.label} ({compare.right.value}): <output>{compare.verdict}</output>
  </p>
}

// The scene body: the bulb row and day counter for the latest matching frame, then its explanation.
export default function LearningScenes({ scene, beat, run }) {
  const matching = framesFor(run, scene)
  const frame = beat?.frame ?? matching[matching.length - 1] ?? run?.frames?.[run.frames.length - 1]
  if (!run || !frame) return <p>{scene?.title ?? 'Press Play to begin.'}</p>
  const n = run.input.bulbs.length
  const k = run.input.k
  return <div style={{ display: 'grid', gap: 8 }}>
    <p><strong>{frame.message}</strong></p>
    <BulbRow frame={frame} n={n} k={k} />
    <output aria-label="Day">
      {frame.day ? `Day ${frame.day} of ${n}` : 'Before day 1'}
      {frame.result !== null ? ` · answer ${frame.result}` : ''}
    </output>
    <CompareBox compare={frame.compare} />
    <p>{frame.why}</p>
  </div>
}

// Returns one beat per trace frame that belongs to the scene, in run order.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  return framesFor(run, scene).map(frame => ({
    title: frame.day ? `${scene?.title ?? 'Step'}: day ${frame.day}` : (scene?.title ?? 'Start'),
    narration: frame.why ?? frame.message ?? '',
    frame,
  }))
}
