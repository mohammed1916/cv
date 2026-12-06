// Scenes for the guided story. Every picture is drawn from the real trace frames of the current run.

// Scene list. Each implementation scene takes one beat per trace frame of its phase.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'rule-window', title: 'Pick a window, not single values' },
  { id: 'impl-start', title: 'Set the search range' },
  { id: 'impl-probe', title: 'Compare the two edges' },
  { id: 'impl-done', title: 'Return the window' },
]

const IMPLEMENTATION_PHASE = {
  'impl-start': 'start',
  'impl-probe': 'probe',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'A sorted list, a count k and a target x go in. The answer is the k values closest to x, written out in sorted order, with the smaller value winning any tie in distance.',
  'rule-window': 'The k answers always sit next to each other in the sorted list. So instead of choosing values one by one, we only need to find where that block of k starts.',
}

// Returns the beats for one scene. Implementation scenes map each matching trace frame to a beat.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    return (run.frames ?? [])
      .filter(frame => frame.phase === phase)
      .map(frame => ({
        title: scene.title,
        narration: `${frame.why ?? ''} ${frame.message ?? ''}`.trim(),
        frame,
      }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

const cell = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Window cells are filled, the probed left edge is dashed, and the value just past the window is outlined.
const tone = {
  inside: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, borderColor: 'var(--primary)' },
  probe: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed', borderColor: 'var(--primary)' },
  outside: { background: 'var(--surface2)', color: 'var(--text)', borderColor: 'var(--border)' },
}

function ValueStrip({ values, roles, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {values.map((value, index) => <span key={index} style={{ ...cell, ...tone[roles[index] ?? 'outside'], display: 'inline-grid', justifyItems: 'center', minWidth: 40 }}>
      <small>{index}</small>
      <strong>{value}</strong>
    </span>)}
  </div>
}

// Draws one trace frame: the sorted list, the window it currently describes, and any edges being compared.
function FrameView({ frame, scene }) {
  const arr = frame.arr ?? []
  const k = frame.k ?? 0
  const roles = {}
  let windowStart = null
  if (frame.phase === 'probe' && typeof frame.mid === 'number') {
    windowStart = frame.mid
    roles[frame.mid] = 'probe'
    roles[frame.mid + k] = 'probe'
  } else if (frame.phase === 'done') {
    windowStart = frame.lo
  }
  if (windowStart !== null) {
    for (let i = windowStart; i < windowStart + k && i < arr.length; i++) roles[i] = roles[i] === 'probe' ? 'probe' : 'inside'
  }
  const { compare } = frame
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{frame.message}</strong></p>
    <ValueStrip values={arr} roles={roles} label={`${scene.title} values`} />
    <small>target x = {frame.x} · window length k = {k} · search range {frame.lo} to {frame.hi}</small>
    {compare && <output aria-label="Edge comparison">{`${compare.left.label} = ${compare.left.value}; ${compare.right.label} = ${compare.right.value}. ${compare.verdict}.`}</output>}
    {frame.result && <output aria-label="Answer">{`Answer: [${frame.result.join(', ')}]`}</output>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (frame) return <FrameView frame={frame} scene={scene} />
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (scene.id === 'input-output') {
    const { arr = [], k, x } = run.input ?? {}
    return <p>Input: <code>arr = [{arr.join(', ')}]</code>, <code>k = {k}</code>, <code>x = {x}</code>. Output: <strong>[{(run.result ?? []).join(', ')}]</strong></p>
  }
  return <p role="status">{beat?.narration ?? TEXT[scene.id] ?? scene.title}</p>
}
