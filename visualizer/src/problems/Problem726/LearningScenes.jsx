// Scenes for the guided story of the stack-of-counts scan. Every picture is drawn from the run's own trace frames.

const SCENE_TEXT = {
  'input-formula': 'The input is one formula string. Element names start with a capital letter and may continue with small letters. A number after a name or a closing bracket repeats it, and no number means once.',
  'outer-level': 'The scan begins with a single empty count level. That bottom level will end up holding the totals for the whole formula.',
  'open-group': 'An opening bracket pushes a fresh, empty level on top of the stack. Atoms inside the brackets are counted there, apart from everything outside.',
  'add-atom': 'An element name and its optional number are read together. The count is added to the top level, which belongs to the innermost bracket still open.',
  'close-group': 'A closing bracket pops the top level and reads the number after it. Each count in the popped level is multiplied by that number and added into the level now on top.',
  'result': 'When the scan reaches the end, only the bottom level is left. Its element names are sorted, and each count above one is written after its name.',
}

const PHASE_OF_SCENE = {
  'outer-level': 'start',
  'open-group': 'open',
  'add-atom': 'atom',
  'close-group': 'close',
  'result': 'done',
}

const CELL = { fontFamily: 'monospace', padding: '3px 6px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)', minWidth: 18, textAlign: 'center' }
const FOCUS = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, borderColor: 'var(--primary)' }
const READ = { opacity: 0.55 }

// The token that starts at a position: a bracket, or an element name with its number.
function tokenSpan(formula, position) {
  if (position >= formula.length) return [position, position]
  let end = position + 1
  if (formula[position] === ')') {
    while (end < formula.length && /[0-9]/.test(formula[end])) end++
  } else if (formula[position] !== '(') {
    while (end < formula.length && /[a-z]/.test(formula[end])) end++
    while (end < formula.length && /[0-9]/.test(formula[end])) end++
  }
  return [position, end]
}

// The formula as characters. Characters already read are faded; the token handled in this frame is filled.
function FormulaStrip({ formula, position }) {
  const chars = [...formula]
  if (chars.length > 80) {
    const [from, to] = position === undefined ? [0, 0] : tokenSpan(formula, position)
    return <p style={{ fontFamily: 'monospace', wordBreak: 'break-all' }} aria-label="Formula">
      <span style={READ}>{formula.slice(0, from)}</span><strong>{formula.slice(from, to)}</strong>{formula.slice(to)}
    </p>
  }
  const [from, to] = position === undefined ? [-1, -1] : tokenSpan(formula, position)
  return <div aria-label="Formula" style={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center', margin: '6px 0' }}>
    {chars.map((ch, index) => <span key={index} style={{ display: 'inline-grid', justifyItems: 'center' }}>
      <span style={{ ...CELL, ...(index >= from && index < to ? FOCUS : position !== undefined && index < from ? READ : {}) }}>{ch}</span>
      <small style={{ fontSize: '0.65em' }}>{index}</small>
    </span>)}
  </div>
}

// The stack of count levels, drawn with the top of the stack first.
function LevelStack({ levels }) {
  return <div aria-label="Stack of count levels (top first)" style={{ display: 'grid', gap: 4, margin: '6px 0' }}>
    {levels.map((atoms, depth) => ({ atoms, depth })).reverse().map(({ atoms, depth }, index) => <div key={depth}
      style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '4px 8px', borderRadius: 6, border: `1px solid ${index === 0 ? 'var(--primary)' : 'var(--border)'}`, background: 'var(--surface)' }}>
      <small style={{ minWidth: 80 }}>{depth === 0 ? 'bottom level' : `group depth ${depth}`}{index === 0 ? ' (top)' : ''}</small>
      <span style={{ fontFamily: 'monospace' }}>{atoms}</span>
    </div>)}
  </div>
}

function FrameView({ run, frame }) {
  return <div style={{ display: 'grid', gap: 6 }}>
    <p><strong>{frame.message}</strong></p>
    <FormulaStrip formula={run.input} position={frame.phase === 'start' ? undefined : frame.position} />
    <LevelStack levels={frame.levels} />
    {frame.why && <p>{frame.why}</p>}
    {frame.phase === 'done' && <output aria-label="Answer">{frame.result}</output>}
  </div>
}

// One beat per trace frame of the matching phase, so the picture follows each executed operation.
export function getLearningSteps({ scene, run }) {
  const text = SCENE_TEXT[scene.id]
  if (!run) return text ? [{ title: scene.title, narration: text }] : []
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    return run.frames.filter(frame => frame.phase === phase).map(frame => ({
      title: scene.title,
      narration: `${text} ${frame.message}`,
      frame,
    }))
  }
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  if (id === 'input-formula') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FormulaStrip formula={run.input} />
  </>

  if (beat?.frame) return <FrameView run={run} frame={beat.frame} />

  if (PHASE_OF_SCENE[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <p role="status">This operation does not happen for the current formula.</p>
    <FormulaStrip formula={run.input} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
