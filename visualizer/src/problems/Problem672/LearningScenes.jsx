// Scenes for the guided story. Every beat is one real frame of the trace built by buildTrace in algorithm.js.
// Each frame holds the set of distinct bulb patterns after `depth` presses; the scene draws those patterns
// as rows of bulbs and marks the patterns that were not present one press earlier.

const PHASE_NOTE = {
  start: 'Before any press there is exactly one pattern, so the set starts with a single entry.',
  press: 'Each earlier pattern meets all four buttons, and patterns that come out identical are stored only once.',
  done: 'No presses remain, so the size of the final set is the answer.',
}

// Which bulbs each button touches, counted from bulb 1. Written to match the button functions in algorithm.js.
const BUTTONS = [
  { name: 'all', hits: () => true },
  { name: 'odd', hits: i => i % 2 === 0 },
  { name: 'even', hits: i => i % 2 === 1 },
  { name: '1, 4, 7, …', hits: i => i % 3 === 0 },
]

const bulb = on => ({
  display: 'inline-block', width: 18, height: 18, borderRadius: '50%', margin: 2,
  border: '1px solid var(--border)',
  background: on ? '#facc15' : 'var(--surface2)',
  boxShadow: on ? '0 0 6px #facc15' : 'none',
})

function Pattern({ bits, fresh, label }) {
  return <div aria-label={label} style={{
    display: 'inline-flex', alignItems: 'center', gap: 2, padding: '3px 6px', margin: 3, borderRadius: 8,
    border: fresh ? '2px solid var(--primary)' : '1px solid var(--border)', background: 'var(--surface)',
  }}>
    {[...bits].map((b, i) => <span key={i} title={`bulb ${i + 1} ${b === '1' ? 'on' : 'off'}`} style={bulb(b === '1')} />)}
    <code style={{ marginLeft: 6, fontSize: 12, color: 'var(--text)' }}>{bits}</code>
  </div>
}

// Small legend: one row per button with the bulbs it flips highlighted.
function ButtonLegend({ n }) {
  return <div aria-label="Buttons and the bulbs they flip" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
    {BUTTONS.map(btn => <div key={btn.name} style={{ fontSize: 12, color: 'var(--text)' }}>
      <div>button {btn.name}</div>
      {Array.from({ length: n }, (_, i) => <span key={i} style={{
        display: 'inline-block', width: 12, height: 12, margin: 1, borderRadius: 3,
        border: '1px solid var(--border)', background: btn.hits(i) ? 'var(--primary)' : 'transparent',
      }} />)}
    </div>)}
  </div>
}

// Beats are built from trace frames. A scene id that matches a trace phase gets only those frames;
// any other scene id gets the full sequence so nothing is hidden.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) return []
  const phase = PHASE_OF_SCENE[scene.id]
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : run.frames
  if (!frames.length) {
    return [{ title: scene.title, narration: PHASE_NOTE[phase] ?? 'This input has no step for this scene.', frame: null }]
  }
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${PHASE_NOTE[frame.phase] ?? ''}`.trim(),
    frame,
  }))
}

const PHASE_OF_SCENE = {
  'start-state': 'start',
  'apply-press': 'press',
  'final-answer': 'done',
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? beat?.step ?? (run ? run.frames.at(-1) : null)
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  const n = run.input.n
  // The set one press earlier, taken from the same run, so newly reached patterns can be outlined.
  const prev = frame.phase === 'press'
    ? run.frames.find(f => f.phase !== 'done' && f.depth === frame.depth - 1)
    : null
  const before = new Set(prev ? prev.states : frame.states)
  const sorted = [...frame.states].sort().reverse()
  return <>
    <ButtonLegend n={n} />
    {prev && <div style={{ marginBottom: 6 }}>
      <small style={{ color: 'var(--text)' }}>After {prev.depth} press{prev.depth === 1 ? '' : 'es'} ({prev.states.length}):</small>
      <div>{[...prev.states].sort().reverse().map(s => <Pattern key={s} bits={s} label={`earlier pattern ${s}`} />)}</div>
    </div>}
    <small style={{ color: 'var(--text)' }}>
      After {frame.depth} press{frame.depth === 1 ? '' : 'es'} ({frame.states.length}){prev ? ' — outlined patterns were not in the previous set' : ''}:
    </small>
    <div aria-label="Distinct patterns">
      {sorted.map(s => <Pattern key={s} bits={s} fresh={!!prev && !before.has(s)} label={`pattern ${s}`} />)}
    </div>
    <output aria-label="Distinct pattern count" style={{ display: 'block', color: 'var(--text)', marginTop: 8 }}>
      Distinct patterns: <strong>{frame.states.length}</strong> · presses used {frame.depth} of {run.input.presses}
      {frame.phase === 'done' ? ` · answer ${frame.result}` : ''}
    </output>
    {frame.message && <p>{frame.message}</p>}
    {frame.why && <p>{frame.why}</p>}
  </>
}
