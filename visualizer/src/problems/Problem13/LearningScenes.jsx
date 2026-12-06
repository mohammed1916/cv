// Scenes for the guided story. Every picture is drawn from the same run (run.frames from buildTrace).
const SCENES = [
  { id: 'init', title: 'Start the total', text: 'The total starts at zero. No symbol has been read yet.' },
  { id: 'value', title: 'Read the current symbol', text: 'Look up the value of the symbol at position i.' },
  { id: 'next', title: 'Look one symbol ahead', text: 'Look up the value of the symbol at i + 1. At the end there is no next symbol, so the value is 0.' },
  { id: 'check', title: 'Compare the two values', text: 'If the current value is smaller than the next value, the pair is subtractive.' },
  { id: 'subtract', title: 'Subtract the smaller value', text: 'A smaller symbol before a larger one is subtracted from the total.' },
  { id: 'add', title: 'Add the value', text: 'Otherwise the current value is added to the total.' },
  { id: 'done', title: 'Return the total', text: 'After the last symbol the running total is the integer value.' },
]

const PHASE_LINE = { init: 6, value: 8, next: 9, check: 10, subtract: 11, add: 13, done: 14 }

const CELL = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  next: { background: 'var(--surface)', color: 'var(--text)', outline: '2px solid var(--primary)' },
}

// The symbols as a row. The current symbol is filled, the look-ahead symbol is outlined.
function SymbolRow({ input, index }) {
  return <div aria-label="Symbols" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...input].map((ch, k) => {
      const state = k === index ? 'current' : k === index + 1 && index >= 0 ? 'next' : 'plain'
      return <span key={k} style={{ ...CELL.base, ...CELL[state] }}>
        <small style={{ fontSize: '0.7em' }}>{k === index ? 'i' : k === index + 1 ? 'i+1' : ''}</small>
        <span>{ch}</span>
      </span>
    })}
  </div>
}

// Signed terms added so far, in scan order, with the running total at the end.
function TermsRow({ terms, result }) {
  return <div aria-label="Running total" style={{ margin: '8px 0', fontFamily: 'monospace' }}>
    {terms.length === 0 ? <small>no terms yet</small> : terms.map((t, k) => <span key={k} style={{ marginRight: 8 }}>
      {t.value < 0 ? '−' : k ? '+' : ''}{Math.abs(t.value)} <small>({t.label})</small>
    </span>)}
    <div><strong>total = {result}</strong></div>
  </div>
}

// The comparison as two values and a verdict. Only shown on check frames.
function CompareBox({ compare }) {
  if (!compare) return null
  return <div aria-label="Comparison" style={{ margin: '8px 0' }}>
    <span style={{ fontFamily: 'monospace' }}>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}</span>
    <p>{compare.verdict}</p>
  </div>
}

// Draws one frame for the current scene: the symbols, the values, the comparison and the total.
function FrameView({ frame, input }) {
  return <li style={{ marginBottom: 12 }}>
    <SymbolRow input={input} index={frame.index} />
    {frame.currChar && <p style={{ fontFamily: 'monospace' }}>
      value = {frame.currVal}{frame.nextVal !== undefined && frame.index >= 0 ? `, next = ${frame.nextVal}` : ''}
    </p>}
    <CompareBox compare={frame.compare} />
    <TermsRow terms={frame.terms} result={frame.res} />
    <p>{frame.why}</p>
  </li>
}

// Frames for one scene. The phase on each frame decides which scene draws it.
export function framesForScene(run, sceneId) {
  return (run?.frames ?? []).filter(frame => frame.phase === sceneId)
}

export function getLearningSteps({ scene, run }) {
  const info = SCENES.find(s => s.id === scene.id)
  if (!info) return []
  const frames = framesForScene(run, scene.id)
  if (!frames.length) return [{ title: info.title, narration: info.text }]
  return frames.map(frame => ({ title: info.title, narration: `${info.text} ${frame.why}`, frame, line: frame.activeLine }))
}

export default function LearningScenes({ scene, run }) {
  const info = SCENES.find(s => s.id === scene.id)
  if (!info) return <p>This step is not part of the story.</p>
  const frames = framesForScene(run, scene.id)
  return <>
    <p>{info.text}</p>
    {frames.length === 0
      ? <p><em>This step does not run for the current input.</em></p>
      : <ol style={{ listStyle: 'none', padding: 0 }}>
        {frames.map((frame, k) => <FrameView key={k} frame={frame} input={run.input} />)}
      </ol>}
    <small>Pseudocode line {PHASE_LINE[scene.id]}</small>
  </>
}
