// Scenes for the guided story. Pictures and narration are drawn from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Each storyGuide phase reads one kind of trace frame. Unknown scene ids show every frame in order.
const FRAMES_OF_SCENE = { start: ['start'], inspect: ['enter'], update: ['exit'], done: ['done'] }

function listText(values) {
  return `[${values.join(', ')}]`
}

// Plain-language narration written for this solver. It describes what the frame's stack and output hold.
function narrate(frame, run) {
  const stack = frame.stack ?? []
  const order = frame.order ?? []
  if (frame.phase === 'start') {
    return 'Before the walk begins, the stack and the output list are both empty, so nothing is emitted yet.'
  }
  if (frame.phase === 'enter' && stack.length === 1) {
    return `Push the root ${stack[0]} first. It stays on the stack until every subtree below it has been emitted.`
  }
  if (frame.phase === 'enter') {
    const value = stack[stack.length - 1]
    return `Step into child ${value}. Its parent stays just beneath it on the stack, waiting for this branch to finish. The stack now holds ${stack.length} nodes.`
  }
  if (frame.phase === 'exit') {
    const value = order[order.length - 1]
    return `${value} has no unvisited children left, so it leaves the stack and becomes output item ${order.length}. Output so far: ${listText(order)}.`
  }
  if (frame.phase === 'done') {
    const result = run?.result ?? order
    return `The stack is empty, so the output is the postorder sequence ${listText(result)}.`
  }
  return frame.message ?? ''
}

// Pure beat builder. Returns [] when there is no trace, so the caller falls back to the scene description.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames) return []
  const phases = FRAMES_OF_SCENE[scene.id] ?? null
  const frames = run.frames.filter(frame => !phases || phases.includes(frame.phase))
  if (!frames.length) return []
  return frames.map(frame => ({ title: scene.title, narration: narrate(frame, run), frame, step: frame }))
}

const FRAME_BOX = {
  minWidth: 56, padding: '6px 10px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
  color: 'var(--text)', border: '1px solid var(--border)', background: 'var(--surface)',
}
const ACTIVE = 'color-mix(in srgb, var(--accent, #0891b2) 30%, var(--surface2))'
const DONE = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'

// Stack drawn top-down: the node on top is the one being worked on.
function StackColumn({ stack }) {
  if (!stack.length) return <p>The stack is empty.</p>
  const top = stack.length - 1
  return <div role="img" aria-label="Stack, top at the upper end" style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4, alignItems: 'flex-start' }}>
    {stack.map((value, i) => <div key={i} style={{ ...FRAME_BOX, background: i === top ? ACTIVE : FRAME_BOX.background, minWidth: 90 }}>
      {value}{i === top ? ' (top)' : ''}
    </div>)}
  </div>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  const stack = frame.stack ?? []
  const order = frame.order ?? []
  const finishedNow = frame.phase === 'exit' ? order[order.length - 1] : null
  return <>
    <StackColumn stack={stack} />
    <p>Output so far:</p>
    <div role="img" aria-label="Output list" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {order.length === 0 && <span>Empty</span>}
      {order.map((value, i) => <div key={i} style={{ ...FRAME_BOX, background: i === order.length - 1 && finishedNow !== null ? DONE : FRAME_BOX.background }}>{value}</div>)}
    </div>
    {frame.phase === 'done' && <p role="status">Postorder: {listText(run.result)}</p>}
  </>
}
