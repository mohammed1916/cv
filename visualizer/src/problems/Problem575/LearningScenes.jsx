// Guided-story scenes for Problem 575. Every beat points at a real frame from buildTrace, so the
// picture always matches the state the narration describes.

const SEEN = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const REPEAT = 'color-mix(in srgb, var(--warning, #d97706) 22%, var(--surface2))'

const SCENE_FRAMES = {
  setup: ['setup'],
  result: ['result'],
}

// Beats for one scene. The trace stays the source of truth: beats only select frames from it.
export function getLearningSteps({ scene, run }) {
  const frames = run?.frames ?? []
  if (!frames.length) return []
  const id = scene?.id
  if (id && SCENE_FRAMES[id]) {
    const wanted = SCENE_FRAMES[id]
    return frames.filter(frame => wanted.includes(frame.phase)).map(frame => beatFor(frame, run))
  }
  // Scan scene (or any unrecognised scene): one beat per frame, so every candy is shown in order.
  return frames.map(frame => beatFor(frame, run))
}

function beatFor(frame, run) {
  const title = TITLES[frame.phase] ?? 'Step'
  const narration = [frame.why, frame.message].filter(Boolean).join(' ')
  return { title, narration, frame, run }
}

const TITLES = {
  setup: 'Set the cap',
  scan: 'Read a candy',
  new_type: 'A new type',
  repeat_type: 'A repeated type',
  result: 'Take the smaller number',
}

// Shows the set of types seen so far, the cap, and the candy being read in this frame.
export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  const types = frame.types ?? []
  const half = frame.half
  return <>
    <p>Allowed to eat: <strong>{half}</strong> candies (half of {frame.n}).</p>
    <div role="img" aria-label="Types seen so far" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 44 }}>
      {types.length === 0 && <span style={{ color: 'var(--text-muted)' }}>No types in the set yet.</span>}
      {types.map(type => {
        const current = frame.candy === type
        const isNew = current && frame.isNew === true
        const repeated = current && frame.isNew === false
        return <div key={type} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', color: 'var(--text)', border: current ? '2px solid var(--text)' : '1px solid var(--border)', background: isNew ? SEEN : repeated ? REPEAT : 'var(--surface)' }}>
          {type}
        </div>
      })}
    </div>
    {frame.candy !== null && frame.candy !== undefined && <p>Candy being read: <code>{frame.candy}</code> (position {frame.index})</p>}
    <p>Distinct types so far: <strong>{types.length}</strong></p>
    {frame.compare && <p role="status">{frame.compare.left.label}: {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}. {frame.compare.verdict}</p>}
    {frame.result !== null && frame.result !== undefined && <p>Answer: <strong>{frame.result}</strong></p>}
  </>
}
