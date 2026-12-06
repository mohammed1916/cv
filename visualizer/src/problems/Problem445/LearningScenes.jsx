// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// One scene per teaching moment. Each filter picks the first trace frame that shows that moment.
const SCENES = {
  'stacks-loaded': {
    title: 'Load the digits into stacks',
    filter: frame => frame.phase === 'load_stacks',
    text: 'Each number is read most significant digit first, so its last digit is at the end of the list. Treating the list as a stack puts that least significant digit on top, where it can be taken first.',
  },
  'column-start': {
    title: 'Start a column',
    filter: frame => frame.phase === 'processing',
    text: 'Each pass of the loop handles one column, starting from the right-hand side of the sum. The carry from the previous column is the starting total, and the loop continues while a digit or a carry remains.',
  },
  'pop-first': {
    title: 'Take a digit from the first number',
    filter: frame => frame.phase === 'popped1',
    text: 'The top digit of the first stack is removed and added to the running total. If that stack is already empty, nothing is added from it.',
  },
  'pop-second': {
    title: 'Take a digit from the second number',
    filter: frame => frame.phase === 'popped2',
    text: 'The top digit of the second stack is removed and added to the same running total. Both numbers contribute to one column before the digit is written.',
  },
  'write-digit': {
    title: 'Write the column digit',
    filter: frame => frame.phase === 'digit_created',
    text: 'The column sum is split into a ones digit and a carry. The ones digit is placed at the front of the result, because each new column is more significant than the ones already written.',
  },
  'carry-out': {
    title: 'Carry into the next column',
    filter: frame => frame.phase === 'digit_created' && frame.carry > 0,
    text: 'A column sum of ten or more leaves a carry of one for the next, more significant column. If both stacks are empty, that carry becomes the leading digit of the result.',
    fallbackInput: { l1: [9, 9, 9], l2: [1] },
  },
  'done': {
    title: 'Return the result',
    filter: frame => frame.phase === 'done',
    text: 'Both stacks are empty and no carry remains, so every column has been written. The digits gathered at the front of the result are read from most significant to least significant.',
  },
}

// Scene id -> steps for the walkthrough. Each step narrates the scene and the matching trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const config = SCENES[scene.id]
  if (!config) return []
  const frame = run.frames.find(config.filter)
  if (!frame) return []
  return [{ title: config.title, narration: `${config.text} ${frame.message}`, frame }]
}

// The frame shown by a scene. Scenes that a run can miss use an authored sample so the picture still appears.
function pickFrame(run, scene) {
  const config = SCENES[scene.id]
  const own = run.frames.find(config.filter)
  if (own) return { frame: own, input: run.input, sample: false }
  const sample = buildTrace(parseInput(config.fallbackInput))
  return { frame: sample.frames.find(config.filter), input: sample.input, sample: true }
}

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', justifyContent: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  top: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  now: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, outline: '2px solid var(--primary)', outlineOffset: 2 },
  popped: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.35, textDecoration: 'line-through' },
}

// A stack of digits drawn with the most significant digit on the left and the top on the right.
// Digits removed from the top are dimmed; the digit removed in this frame is outlined.
function DigitStack({ label, digits, remaining, justPopped }) {
  const topIndex = remaining.length - 1
  return <section aria-label={label} style={{ margin: '6px 0' }}>
    <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
      {digits.map((digit, index) => {
        const popped = index >= remaining.length
        const style = popped
          ? CELL.popped
          : index === topIndex ? CELL.top : CELL.kept
        const now = justPopped && index === remaining.length
        return <span key={index} style={{ ...CELL.base, ...(now ? CELL.now : style) }}>{digit}</span>
      })}
    </div>
    <small>{remaining.length ? 'top (least significant) is on the right' : 'stack is empty'}</small>
  </section>
}

function Result({ digits }) {
  return <div aria-label="Result so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
    {digits.length === 0 ? <em>empty</em> : digits.map((digit, index) => <span key={index} style={{ ...CELL.base, ...CELL.kept, borderColor: 'var(--primary)' }}>{digit}</span>)}
  </div>
}

function ColumnEquation({ frame }) {
  const a = frame.a ?? 0
  const b = frame.b ?? 0
  const carryIn = frame.total - a - b
  return <p aria-label="Column arithmetic" style={{ fontFamily: 'monospace' }}>
    carry {carryIn} + first {frame.a ?? '-'} + second {frame.b ?? '-'} = <b>{frame.total}</b>
    {frame.digit !== null && frame.digit !== undefined ? <> : write <b>{frame.digit}</b>, carry <b>{frame.carry}</b></> : null}
  </p>
}

// Shows the state of the frame that matches the scene: both stacks, the column arithmetic and the result so far.
export default function LearningScenes({ scene, run }) {
  if (!run || !SCENES[scene.id]) return null
  const { frame, input, sample } = pickFrame(run, scene)
  if (!frame) return null
  return <div className="guided-learning__scene-body" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
    {sample && <small>This step is not reached by the current input, so an authored sample is shown.</small>}
    <DigitStack label="First number" digits={input.l1} remaining={frame.s1} justPopped={frame.a !== null && (frame.phase === 'popped1' || frame.phase === 'digit_created')} />
    <DigitStack label="Second number" digits={input.l2} remaining={frame.s2} justPopped={frame.b !== null && (frame.phase === 'popped2' || frame.phase === 'digit_created')} />
    {['popped1', 'popped2', 'digit_created'].includes(frame.phase) && <ColumnEquation frame={frame} />}
    <div>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>Result so far (most significant first)</div>
      <Result digits={frame.result} />
    </div>
    {frame.phase === 'done' && <p>Answer: <output>{frame.result.join('')}</output></p>}
  </div>
}
