// Guided-story scenes for Design Phone Directory. Every picture is drawn from the frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

const SCENE_TEXT = {
  'input-output': 'The input is an object with maxNumbers and a list of operations. Each get returns a free number or -1, each check returns whether a number is free, and each release takes a number back. The output lists the answer of every operation in order.',
  'expected-answer': 'A number handed out by get is never handed out again until it is released. check reports whether a number is currently free. Releasing a number that is already free must not change anything.',
  'impl-start': 'Start with every flag clear, the released stack empty and nextFresh at 0. Every number from 0 to maxNumbers - 1 is free.',
  'impl-get-reuse': 'When the released stack is not empty, get pops its top and hands that number out. The most recently released number is reused first.',
  'impl-get-fresh': 'When nothing is released, get hands out nextFresh and moves the pointer one step forward. The pointer only moves forward, so every number is handed out fresh once.',
  'impl-exhausted': 'When the stack is empty and nextFresh has reached maxNumbers, every number is in use, so get returns -1.',
  'impl-check': 'check only reads the flag for the number. It is available when the number is in range and its flag is clear.',
  'impl-release': 'release does nothing unless the number is in range and in use. A release that succeeds clears the flag and pushes the number onto the released stack.',
  'impl-done': 'Every operation has been applied, so the collected outputs are the answer.',
  'edge-reuse-order': 'Release 2 and then 0. The next get returns 0, because the most recently released number is on top. This shows last in, first out reuse.',
  'edge-release-free': 'Releasing a number that is already free changes nothing. The stack gets no duplicate, so a later get cannot hand out the same number twice.',
  'edge-exhaust': 'With two numbers, two gets use them up. The third get returns -1, and a release makes one number available again.',
}

// Authored sample inputs for the edge scenes. They are not taken from the problem statement.
const EDGE_INPUTS = {
  'edge-reuse-order': { maxNumbers: 3, operations: [{ type: 'get' }, { type: 'get' }, { type: 'get' }, { type: 'release', number: 2 }, { type: 'release', number: 0 }, { type: 'get' }] },
  'edge-release-free': { maxNumbers: 3, operations: [{ type: 'get' }, { type: 'release', number: 1 }, { type: 'get' }, { type: 'get' }, { type: 'get' }] },
  'edge-exhaust': { maxNumbers: 2, operations: [{ type: 'get' }, { type: 'get' }, { type: 'get' }, { type: 'release', number: 1 }, { type: 'get' }] },
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-get-reuse': frame => frame.phase === 'reuse',
  'impl-get-fresh': frame => frame.phase === 'fresh' && frame.op?.type === 'get' && frame.output !== null,
  'impl-exhausted': frame => frame.phase === 'exhausted',
  'impl-check': frame => frame.phase === 'check' && frame.op?.type === 'check',
  'impl-release': frame => frame.phase === 'release',
  'impl-done': frame => frame.phase === 'done',
}

export const SCENE_IDS = Object.keys(SCENE_TEXT)

const traceOf = input => buildTrace(parseInput(JSON.stringify(input)))

// Returns the state of each number in one frame: in use, released, fresh (never handed out) or free.
function slotStates(frame) {
  const released = new Set(frame.released)
  return Array.from({ length: frame.maxNumbers }, (_, number) => {
    if (frame.inUse[number]) return 'in-use'
    if (released.has(number)) return 'released'
    if (number >= frame.nextFresh) return 'fresh'
    return 'free'
  })
}

const STATE_STYLE = {
  'in-use': { background: '#fecaca', borderColor: '#dc2626', color: '#7f1d1d' },
  released: { background: '#fde68a', borderColor: '#d97706', color: '#78350f' },
  fresh: { background: '#dcfce7', borderColor: '#16a34a', color: '#14532d' },
  free: { background: '#dbeafe', borderColor: '#2563eb', color: '#1e3a8a' },
}

const STATE_LABEL = { 'in-use': 'in use', released: 'released', fresh: 'fresh', free: 'free' }

function SlotStrip({ frame }) {
  const states = slotStates(frame)
  return <div aria-label="Phone numbers" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(64px, 1fr))', gap: 6, margin: '8px 0' }}>
    {states.map((state, number) => {
      const active = frame.number === number
      return <div key={number} style={{
        padding: 6, borderRadius: 6, border: '1px solid', textAlign: 'center', fontSize: 12,
        outline: active ? '3px solid #0ea5e9' : 'none', outlineOffset: 1, ...STATE_STYLE[state],
      }}>
        <strong>{number}</strong>
        <small style={{ display: 'block', fontSize: 10 }}>{STATE_LABEL[state]}</small>
      </div>
    })}
  </div>
}

function ReleasedStack({ stack }) {
  return <div aria-label="Released stack" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Released stack (top on right):</span>
    {stack.length === 0 ? <em>empty</em> : stack.map((number, index) => <span key={index} style={{
      padding: '4px 10px', border: '1px solid #d97706', borderRadius: 4, background: '#fde68a', fontWeight: 700, color: '#0f172a',
    }}>{number}</span>)}
  </div>
}

function FrameView({ frame }) {
  return <>
    <SlotStrip frame={frame} />
    <ReleasedStack stack={frame.released} />
    <p>nextFresh = <output>{frame.nextFresh}</output>{frame.output !== null && frame.output !== undefined ? <> · output <output>{String(frame.output)}</output></> : null}</p>
    {frame.compare && <p>{frame.compare.left.label} {frame.compare.op} {frame.compare.right.label}: {frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}. {frame.compare.verdict}</p>}
  </>
}

function Outputs({ run }) {
  const answer = run.result.map(value => value === null ? '-' : String(value)).join(', ')
  return <>
    <p>Answers of the operations in order: <output>{answer || 'none'}</output></p>
  </>
}

function ImplementationScene({ id, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <FrameView frame={frame} />
    <p><em>{frame.why}</em></p>
  </li>)}</ol>
}

function EdgeScene({ id }) {
  const sample = traceOf(EDGE_INPUTS[id])
  return <>
    <p>{sample.frames.length} frames in this example. Answers: <output>{sample.result.map(value => value === null ? '-' : String(value)).join(', ')}</output></p>
    <ol>{sample.frames.filter(frame => frame.op).map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <FrameView frame={frame} />
    </li>)}</ol>
  </>
}

// Returns the narration steps for one scene. The walkthrough shows each step in order.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (!SCENE_TEXT[id]) return []
  if (!run && !EDGE_INPUTS[id]) return []
  if (IMPLEMENTATION_FILTERS[id] && run) {
    return run.frames.filter(IMPLEMENTATION_FILTERS[id]).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.message}`, frame }))
  }
  return [{ title: scene.title, narration: SCENE_TEXT[id] }]
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <Outputs run={run} />}
  </>
  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <ImplementationScene id={id} run={run} />}
  </>
  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeScene id={id} />
  </>
  return <p>{SCENE_TEXT[id] ?? 'No scene for this step.'}</p>
}
