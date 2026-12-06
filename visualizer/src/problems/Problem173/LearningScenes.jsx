// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the tree with the iterator stack and the values returned so far, taken from one frame.

const WIDTH = 520
const ROW_GAP = 58
const VISUAL_SLOT_LIMIT = 63

// Scene id -> the trace phase whose frames it draws. The order here is the story order.
const SCENES = {
  'iter-start': { phase: 'init', text: 'The iterator starts with an empty stack, then pushes the root and its left spine.' },
  'iter-push-left': { phase: 'descend', text: 'Each push walks down the left side. The smallest pending node ends up on top of the stack.' },
  'iter-next': { phase: 'next', text: 'next() pops the top node. That node is the smallest value not yet returned.' },
  'iter-right-subtree': { phase: 'right', text: 'A popped node with a right child pushes that child\'s left spine, so the following values stay in order.' },
  'iter-exhausted': { phase: 'done', text: 'The stack is empty, so hasNext() is false and the walk is complete.' },
}

const SCENE_ORDER = Object.keys(SCENES)

// One step per frame of the scene's phase. A frame carries the message and the state it describes.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = SCENES[scene.id]
  if (!spec) return []
  return run.frames
    .filter(frame => frame.phase === spec.phase)
    .map(frame => ({ title: scene.title, narration: `${spec.text} ${frame.message}`, frame }))
}

// Positions of the tree nodes in the level-order array. Slots are spread evenly on each depth row.
function layout(levels) {
  const positions = new Map()
  levels.forEach((value, index) => {
    if (value == null) return
    const depth = Math.floor(Math.log2(index + 1))
    const slot = index + 1 - 2 ** depth
    const slots = 2 ** depth
    positions.set(index, { x: ((slot + 0.5) / slots) * WIDTH, y: 28 + depth * ROW_GAP, value })
  })
  return positions
}

// The tree for one frame: stacked nodes are blue, the top is sky blue, the popped node is amber,
// and values already returned are green.
function TreeSnapshot({ run, frame }) {
  const levels = run.input
  if (levels.length > VISUAL_SLOT_LIMIT) {
    return <p><small>The drawing shows trees up to {VISUAL_SLOT_LIMIT} array slots. The stack and output below still show the full state.</small></p>
  }
  const positions = layout(levels)
  const height = Math.max(...[...positions.values()].map(p => p.y)) + 40
  const stackIds = new Set(frame.stack.map(node => node.id))
  const topId = frame.stack.length ? frame.stack[frame.stack.length - 1].id : null
  const returned = new Set(frame.visited)

  return <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label="Binary search tree with iterator state" style={{ width: '100%', maxWidth: WIDTH, height: 'auto' }}>
    {[...positions.entries()].flatMap(([index, pos]) =>
      [2 * index + 1, 2 * index + 2].filter(child => positions.has(child)).map(child => {
        const target = positions.get(child)
        return <line key={`e${index}-${child}`} x1={pos.x} y1={pos.y} x2={target.x} y2={target.y} stroke="var(--border)" strokeWidth="1.5" />
      }))}
    {[...positions.entries()].map(([index, pos]) => {
      const fill = index === topId ? '#0ea5e9'
        : stackIds.has(index) ? '#dbeafe'
          : frame.popped === index ? '#fde68a'
            : returned.has(pos.value) && frame.current !== index ? '#dcfce7'
              : 'var(--surface)'
      const stroke = frame.current === index ? '#f59e0b' : stackIds.has(index) ? '#2563eb' : 'var(--border)'
      return <g key={index}>
        <circle cx={pos.x} cy={pos.y} r="16" fill={fill} stroke={stroke} strokeWidth={frame.current === index || index === topId ? 3 : 1.5} />
        <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={index === topId ? '#fff' : 'var(--text)'}>{pos.value}</text>
      </g>
    })}
  </svg>
}

function ChipRow({ label, items, empty, chipStyle }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', minHeight: 30 }}>
    <span><small>{label}:</small></span>
    {items.length === 0 ? <small>{empty}</small> : items.map((item, index) => <span key={index} style={{ fontFamily: 'monospace', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', ...chipStyle }}>{item}</span>)}
  </div>
}

// One frame: the message from the trace, the tree, then the stack (top last) and the values returned.
function FrameView({ run, frame }) {
  return <li>
    <p>{frame.message}</p>
    <TreeSnapshot run={run} frame={frame} />
    <ChipRow label="Stack (top last)" items={frame.stack.map(node => node.val)} empty="empty" chipStyle={{ background: '#dbeafe', color: '#1e3a8a' }} />
    <ChipRow label="Returned" items={frame.visited} empty="none yet" chipStyle={{ background: '#dcfce7', color: '#14532d' }} />
    {frame.why && <p><small>{frame.why}</small></p>}
  </li>
}

export default function LearningScenes({ scene, run }) {
  const spec = SCENES[scene.id]
  if (!spec || !run) return <p>{scene.title}</p>
  const frames = run.frames.filter(frame => frame.phase === spec.phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{spec.text}</p>
    <ol>{frames.map((frame, index) => <FrameView key={index} run={run} frame={frame} />)}</ol>
  </>
}

export const LEARNING_SCENE_IDS = SCENE_ORDER
