// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

// Maps a scene to the trace phases it shows. Unknown scene ids get no beats and fall back to their description.
const PHASES_BY_ROLE = {
  start: ['init'],
  check: ['check'],
  middle: ['calc'],
  ask: ['call'],
  lower: ['lower'],
  higher: ['higher'],
  found: ['found'],
  done: ['done'],
}

const ROLE_PATTERNS = [
  [/init|start|range/, 'start'],
  [/check|loop|condition|while/, 'check'],
  [/calc|middle|mid/, 'middle'],
  [/ask|call|oracle|guess/, 'ask'],
  [/lower|too-high|too_high|high-answer/, 'lower'],
  [/higher|too-low|too_low|low-answer/, 'higher'],
  [/found|equal|match/, 'found'],
  [/done|complete|return|answer/, 'done'],
]

function roleOf(sceneId = '') {
  const id = String(sceneId).toLowerCase()
  const hit = ROLE_PATTERNS.find(([pattern]) => pattern.test(id))
  return hit ? hit[1] : null
}

const BOX = { padding: 8, borderRadius: 6, border: '2px solid var(--border)', background: 'var(--surface)', textAlign: 'center' }

// The whole number line 1..n. The live range is shaded, the guess is a marker, and the oracle answer is named.
function NumberLine({ frame, n }) {
  const pct = value => `${((value - 1) / Math.max(1, n - 1)) * 100}%`
  const hasRange = frame.left <= frame.right
  const response = frame.response === 0 ? 'Equal: this is the pick.'
    : frame.response === 1 ? 'Higher: the pick is above the guess.'
      : frame.response === -1 ? 'Lower: the pick is below the guess.' : 'No guess has been made yet.'
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 12, margin: '8px 0' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
      <div style={{ ...BOX, background: '#dbeafe' }}><small>left</small><div><b>{frame.left}</b></div></div>
      <div style={{ ...BOX, background: '#fef3c7' }}><small>guess (mid)</small><div><b>{frame.mid ?? '-'}</b></div></div>
      <div style={{ ...BOX, background: '#dbeafe' }}><small>right</small><div><b>{frame.right}</b></div></div>
    </div>
    <section aria-label="Number line">
      <div style={{ fontSize: 12, marginBottom: 6 }}>Numbers 1 to {n}</div>
      <div style={{ position: 'relative', height: 16, borderRadius: 4, background: 'var(--surface2)' }}>
        {hasRange && <div style={{
          position: 'absolute', top: 0, bottom: 0, left: pct(frame.left), right: `${100 - (frame.right / n) * 100}%`,
          background: '#60a5fa', borderRadius: 4,
        }} />}
        {frame.mid !== null && frame.mid !== undefined && <div aria-label={`guess ${frame.mid}`} style={{
          position: 'absolute', top: -4, width: 8, height: 24, left: `calc(${pct(frame.mid)} - 4px)`,
          background: '#d97706', borderRadius: 2,
        }} />}
      </div>
      <div style={{ fontSize: 11, marginTop: 6, color: 'var(--text-muted)' }}>
        {hasRange ? `Search space: ${frame.right - frame.left + 1} numbers [${frame.left}, ${frame.right}]` : 'Search space is empty.'}
      </div>
    </section>
    <section aria-label="Oracle response" style={{ ...BOX, textAlign: 'left', fontFamily: 'monospace', fontSize: 12 }}>
      <div>{response}</div>
      <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>Calls so far: {frame.calls}</div>
    </section>
  </div>
}

// Returns one beat per trace frame for the phases this scene shows. Each beat carries its frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const role = roleOf(scene?.id)
  const phases = role ? PHASES_BY_ROLE[role] : null
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: `${frame.why} ${frame.message}`.trim(), frame }))
}

export default function LearningScenes({ scene, run, beat }) {
  const role = roleOf(scene?.id)
  const phases = role ? PHASES_BY_ROLE[role] : null
  if (!run || !phases) return <p>{scene?.description || 'This operation is not needed for the current input.'}</p>

  const frame = beat?.frame ?? run.frames.find(item => phases.includes(item.phase))
  if (!frame) return <p>This step does not run for the current input.</p>

  return <div>
    <NumberLine frame={frame} n={run.input.n} />
    <p>{frame.message}</p>
  </div>
}
