// Guided story scenes for Problem 282. Every picture is drawn from the trace frames of the same run.
// Scene ids map to trace phases: start, operand, attach, leading-zero, check, record, finish.

const SCENE_PHASE = {
  start: 'init',
  operand: 'operand',
  attach: 'extend',
  'leading-zero': 'skip',
  check: 'check',
  record: 'record',
  finish: 'done',
}

const SCENE_TEXT = {
  start: 'Begin at position 0 with an empty expression and value 0. Nothing has been chosen yet, so every digit is still ahead of us.',
  operand: 'Read a block of digits from the current position to a chosen end. The block is one number in the expression. A longer block cannot start with 0, so the loop stops when it would.',
  attach: 'Put +, - or * in front of the operand. For +, the value grows. For -, it shrinks. For *, the last term must be undone and multiplied, so that * binds before + and -.',
  'leading-zero': 'When the digit at this position is 0, the operand can only be the single digit 0. Longer blocks would have a leading zero, so the loop breaks here.',
  check: 'When every digit has been used, the running value is final. It is compared with the target. If they differ, the branch is discarded and the search returns to try another split.',
  record: 'The final value equals the target, so the expression is kept in the results.',
  finish: 'Every split of the digits has been tried. The results list holds every expression that evaluates to the target.',
}

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-block' },
  span: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  used: { opacity: 0.45 },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
}

const fmt = n => (n < 0 ? `(${n})` : `${n}`)

// Frames of the phase this scene shows, each paired with the parent state for attach frames.
// The operand frame for the same span holds the state the operator is attached to.
function framesFor(scene, run) {
  const phase = SCENE_PHASE[scene.id]
  if (!phase || !run?.frames) return []
  const out = []
  run.frames.forEach((frame, index) => {
    if (frame.phase !== phase) return
    let parent = null
    if (phase === 'extend' && frame.pos > 0) {
      for (let i = index - 1; i >= 0; i--) {
        const g = run.frames[i]
        if (g.phase === 'operand' && g.pos === frame.pos && g.end === frame.end) { parent = g; break }
      }
    }
    out.push({ frame, parent })
  })
  return out
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  return framesFor(scene, run).map(({ frame, parent }) => ({ title: scene.title, narration: `${text} ${frame.why}`, frame, parent }))
}

function DigitStrip({ num, pos, end }) {
  const n = num.length
  return <div aria-label="Digits" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...num].map((digit, index) => {
      const inSpan = pos !== null && end !== null && index >= pos && index <= end
      const used = pos !== null && index < pos || pos === n
      const style = { ...CELL.base, ...(inSpan ? CELL.span : CELL.plain), ...(used && !inSpan ? CELL.used : null) }
      return <span key={index} style={style}>{digit}</span>
    })}
  </div>
}

function Expression({ expr, value, target }) {
  return <p>
    Expression so far: <code>{expr === '' ? '(empty)' : expr}</code>, value <output>{value ?? '–'}</output>, target <output>{target}</output>
  </p>
}

function ArithmeticLine({ frame, parent }) {
  const { op, token, value, pos } = frame
  const n = Number(token)
  if (pos === 0 || !parent) {
    return <p>Start with <code>{token}</code>: value {value}, and this is also the last term {frame.last}.</p>
  }
  const p = parent
  let line
  if (op === '+') line = `${fmt(p.value)} + ${n} = ${value}`
  else if (op === '-') line = `${fmt(p.value)} − ${n} = ${value}`
  else line = `${fmt(p.value)} − ${fmt(p.last)} + ${fmt(p.last)} × ${n} = ${value}`
  return <p>
    Operator <b>{op}</b> with operand <code>{token}</code>: <output>{line}</output>
    {op === '*' && <> (undo the last term {fmt(p.last)}, then add {fmt(p.last)} × {n} = {fmt(p.last * n)})</>}
  </p>
}

function Panel({ scene, run, beat }) {
  const items = beat?.frame ? [{ frame: beat.frame, parent: beat.parent ?? null }] : framesFor(scene, run)
  const { num, target } = run.input
  if (!items.length) return <p>This step does not run for the current input.</p>
  const id = scene.id

  if (id === 'start') {
    const { frame } = items[0]
    return <>
      <DigitStrip num={num} pos={null} end={null} />
      <Expression expr="" value={frame.value} target={target} />
      <p>Position 0 of "{num}" is the first digit still to be read.</p>
    </>
  }

  if (id === 'finish') {
    const { frame } = items[0]
    return <>
      <DigitStrip num={num} pos={num.length} end={null} />
      <p>All digits are used. Found <output>{frame.found}</output> expression{frame.found === 1 ? '' : 's'}.</p>
      <ul>{frame.results.map(text => <li key={text}><code>{text}</code></li>)}</ul>
    </>
  }

  return <>
    {items.map(({ frame, parent }, index) => <div key={index} style={{ margin: '6px 0 10px' }}>
      <DigitStrip num={num} pos={frame.pos} end={frame.end} />
      {id === 'operand' && <p>Operand <code>{frame.token}</code> spans positions {frame.pos}–{frame.end}.</p>}
      {id === 'attach' && <ArithmeticLine frame={frame} parent={parent} />}
      {id === 'leading-zero' && <p>Position {frame.pos} holds 0, so the loop stops after the single digit.</p>}
      {id === 'check' && <p>Value <output>{frame.value}</output> compared with target <output>{target}</output>: {frame.value === target ? 'equal' : 'not equal'}.</p>}
      {id === 'record' && <p>Value <output>{frame.value}</output> equals target <output>{target}</output>. Kept: <code>{frame.expr}</code>.</p>}
      <Expression expr={frame.expr} value={frame.value} target={target} />
    </div>)}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const text = SCENE_TEXT[scene.id]
  return <div>
    {text && <p>{text}</p>}
    <Panel scene={scene} run={run} beat={beat} />
  </div>
}
