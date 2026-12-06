// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each frame records the input index, the current text, the pending count and the stack of
// saved (count, prefix) groups. A close frame's repeated text is recovered from the frame before it.

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  read: { background: 'var(--surface)', color: 'var(--text)' },
  unread: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  group: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700 },
}

const TEXT_SCENES = {
  'scene-input': 'The encoded string is read once, from left to right. Plain letters are copied, digits give a repeat count, and brackets open and close repeated groups.',
  'scene-reason': 'A single running text cannot survive a nested group, because the text outside the group must be restored after the group closes. A stack keeps each saved count and prefix until its matching ] arrives.',
  'scene-done': 'When the loop ends every group has been closed, so the stack is empty and the running text is the decoded string.',
}

const FRAME_SCENES = {
  'digit-count': frame => frame.phase === 'digit',
  'open-group': frame => frame.phase === 'open',
  'letter-append': frame => frame.phase === 'letter',
  'close-group': frame => frame.phase === 'close',
  'nested-stack': frame => frame.stack.length >= 2,
}

const SCENE_TITLES = {
  'scene-input': 'Read the encoded string',
  'scene-reason': 'Why a stack is needed',
  'scene-done': 'The stack is empty',
  'digit-count': 'Build the repeat count',
  'open-group': 'Open a group',
  'letter-append': 'Append a letter',
  'close-group': 'Close a group',
  'nested-stack': 'Nested groups on the stack',
}

// The frame just before a close frame is the one that still holds the inner text and the popped entry.
function previousFrame(run, frame) {
  const at = run.frames.indexOf(frame)
  return at > 0 ? run.frames[at - 1] : null
}

// Shows the input characters (the current one outlined), the stack and the running text.
function FramePicture({ run, frame }) {
  const chars = [...run.input]
  return <div aria-label="Frame state" style={{ margin: '8px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div aria-label="Input characters" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      {chars.map((ch, i) => {
        const state = i === frame.index ? 'current' : i < frame.index ? 'read' : 'unread'
        return <span key={i} style={{ ...CELL.base, ...CELL[state] }}>{ch}</span>
      })}
    </div>
    <div aria-label="Stack of open groups" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
      <span>Stack (top on right):</span>
      {frame.stack.length === 0 ? <small>empty</small> : frame.stack.map((entry, i) => <span key={i} style={{ ...CELL.base, ...CELL.group }}>
        <span>{entry.count}</span><small>"{entry.prefix}"</small>
      </span>)}
    </div>
    <p style={{ margin: 0 }}>Running text: <output style={{ fontFamily: 'monospace' }}>"{frame.current}"</output> &middot; Pending count: <output>{frame.count}</output></p>
  </div>
}

// The close frame shows the inner text, the repeat count and the saved prefix that it joins.
function ClosePicture({ run, frame }) {
  const prev = previousFrame(run, frame)
  const entry = prev?.stack[prev.stack.length - 1]
  const inner = prev ? prev.current : ''
  const repeats = entry ? entry.count : 0
  const prefix = entry ? entry.prefix : ''
  return <>
    <FramePicture run={run} frame={frame} />
    <p>Inner text <output style={{ fontFamily: 'monospace' }}>"{inner}"</output> repeated <output>{repeats}</output> time(s), joined to the saved prefix <output style={{ fontFamily: 'monospace' }}>"{prefix}"</output>, gives <output style={{ fontFamily: 'monospace' }}>"{frame.current}"</output>.</p>
  </>
}

function StepPicture({ run, step }) {
  if (!step.frame) return null
  if (step.scene === 'close-group') return <ClosePicture run={run} frame={step.frame} />
  return <FramePicture run={run} frame={step.frame} />
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (TEXT_SCENES[scene.id]) return [{ title: scene.title ?? SCENE_TITLES[scene.id], narration: TEXT_SCENES[scene.id], scene: scene.id, frame: null }]
  const filter = FRAME_SCENES[scene.id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({
    title: scene.title ?? SCENE_TITLES[scene.id],
    narration: frame.why,
    scene: scene.id,
    frame,
  }))
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const steps = getLearningSteps({ scene, run })
  if (!steps.length) return <p>This step does not run for the current input.</p>
  return <ol style={{ paddingLeft: 0, listStyle: 'none', margin: 0 }}>
    {steps.map((step, index) => <li key={index}>
      <p>{step.narration}</p>
      <StepPicture run={run} step={step} />
    </li>)}
  </ol>
}
