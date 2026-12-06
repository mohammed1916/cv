// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput, code } from './algorithm'

// One scene per pseudocode step. Each scene shows the trace frames whose activeLine and phase match it.
export const SCENES = [
  { id: 'start', title: 'Start with two empty stacks', line: 2, filter: frame => frame.phase === 'init' },
  { id: 'push-inbox', title: 'Push writes to the inbox', line: 4, filter: frame => frame.phase === 'push' },
  { id: 'check-outbox', title: 'Check whether the outbox is empty', line: 6, filter: frame => frame.phase === 'transfer' && frame.moved === null && frame.outbox.length === 0 },
  { id: 'pour-inbox', title: 'Pour the inbox into the outbox', line: 7, filter: frame => frame.moved !== null },
  { id: 'skip-transfer', title: 'Leave a non-empty outbox alone', line: 6, filter: frame => frame.phase === 'transfer' && frame.moved === null && frame.outbox.length > 0 },
  { id: 'pop-front', title: 'Pop returns the front', line: 9, filter: frame => frame.phase === 'pop' },
  { id: 'peek-front', title: 'Peek reads the front', line: 11, filter: frame => frame.phase === 'peek' },
  { id: 'empty-check', title: 'Empty checks both stacks', line: 13, filter: frame => frame.phase === 'empty' },
]

// Authored example run, used only when the current input never reaches a scene's step.
export const SAMPLE_INPUT = '[["push",1],["push",2],["peek"],["pop"],["push",3],["pop"],["pop"],["empty"]]'

// Narration for each scene. Each beat is these two sentences plus the trace message for one frame.
export const SCENE_TEXT = {
  'start': 'Both stacks begin empty, so the queue holds nothing. This line creates the inbox and the outbox before any operation runs.',
  'push-inbox': 'push(x) only writes to the inbox, so x lands on top of it. The outbox is left unchanged until a pop or peek needs it.',
  'check-outbox': 'pop and peek both call transfer first, and transfer begins by asking whether the outbox is empty. Only a true answer lets the inbox move across.',
  'pour-inbox': 'The loop pops the top of the inbox and pushes it onto the outbox, one value at a time. Each move reverses the order, so the oldest value finishes on top of the outbox.',
  'skip-transfer': 'When the outbox still holds values, the test is false and transfer does nothing. Its top is already the oldest value, so the front is still correct.',
  'pop-front': 'pop returns the top of the outbox after transfer has run. That value entered the queue first, so it is the correct front.',
  'peek-front': 'peek runs the same transfer step, then reads the top of the outbox without removing it. Both stacks are the same afterwards.',
  'empty-check': 'empty is true only when both stacks are empty. A value in either stack means the queue still holds something.',
}

const CHIP = { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }
const TOP = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const HOT = { outline: '3px solid #f59e0b', fontWeight: 700 }

// A stack drawn bottom to top, so the top value is the one at the top of the column.
// hot is the index of a value to highlight (the value just pushed or moved).
function Stack({ label, items, hot = null }) {
  const top = items.length - 1
  return <div aria-label={`${label} stack, ${items.length} values`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 80 }}>
    <strong>{label}</strong>
    <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4, minHeight: 56, padding: 6, minWidth: 64, border: '2px dashed var(--border)', borderRadius: 8 }}>
      {items.length === 0 ? <small>empty</small> : items.map((value, index) => <span key={index} style={{
        ...CHIP,
        ...(index === top ? TOP : {}),
        ...(index === hot ? HOT : {}),
      }}>{value}</span>)}
    </div>
    <small>{items.length === 0 ? 'no top' : `top: ${items[top]}`}</small>
  </div>
}

// The state of both stacks in one frame, with the queue front and the move (if any).
function FrameBoard({ frame }) {
  const pushed = frame.phase === 'push' ? frame.inbox.length - 1 : null
  const moving = frame.moved !== null
  return <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    <Stack label="Inbox" items={frame.inbox} hot={pushed} />
    {moving && <span aria-label="Moving value" style={{ alignSelf: 'center', fontWeight: 700 }}>moves {frame.moved} →</span>}
    <Stack label="Outbox" items={frame.outbox} hot={moving ? frame.outbox.length - 1 : null} />
  </div>
}

// Shows the comparison the code makes, when the frame has one.
function Compare({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} is {compare.left.value}, {compare.op === '=' ? 'equal to' : 'greater than'} {compare.right.label.toLowerCase()} {compare.right.value}: <output>{compare.verdict}</output>
  </p>
}

// The frames a scene shows. Falls back to the authored example when the current run never reaches this step.
function framesFor(spec, run) {
  const own = run?.frames ? run.frames.filter(spec.filter) : []
  if (own.length) return { frames: own, source: 'run' }
  const sample = buildTrace(parseInput(SAMPLE_INPUT))
  return { frames: sample.frames.filter(spec.filter), source: 'sample' }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = SCENES.find(item => item.id === scene.id)
  if (!spec) return []
  const frames = run.frames.filter(spec.filter)
  if (!frames.length) return [{ title: spec.title, narration: SCENE_TEXT[spec.id] }]
  return frames.map(frame => ({ title: spec.title, narration: `${SCENE_TEXT[spec.id]} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const spec = SCENES.find(item => item.id === scene.id)
  if (!spec) return <p>{scene.title}</p>

  const { frames, source } = framesFor(spec, run)
  const codeLine = code[spec.line - 1]?.trim()

  return <>
    <p>{SCENE_TEXT[spec.id]}</p>
    <p><small>Code line {spec.line}: <code>{codeLine}</code></small></p>
    {source === 'sample' && <p><em>This step does not run for the current input, so the example run below shows it.</em></p>}
    {frames.length === 0 ? <p>This step does not run for the current input.</p> : <ol>
      {frames.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <FrameBoard frame={frame} />
        <Compare compare={frame.compare} />
        {(frame.phase === 'pop' || frame.phase === 'peek' || frame.phase === 'empty') && <p>Returned: <output>{String(frame.answer)}</output></p>}
        {frame.phase !== 'empty' && <p>Queue front: <output>{frame.front === null ? 'none' : frame.front}</output></p>}
      </li>)}
    </ol>}
  </>
}
