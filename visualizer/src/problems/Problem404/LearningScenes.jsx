// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const sampleRun = text => buildTrace(parseInput(text))

// Each implementation scene shows the frames for one kind of decision in the trace.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-empty': frame => frame.phase === 'empty',
  'impl-add': frame => frame.phase === 'add_leaf',
  'impl-skip': frame => frame.phase === 'skip_leaf',
  'impl-descend': frame => frame.phase === 'descend',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with total 0 and call visit on the root. The root is not a left child, so its flag is false.',
  'impl-visit': 'A non-empty node is entered with its left flag. The flag is the only thing that can make a leaf count.',
  'impl-empty': 'A missing child returns at once. Nothing is added, and the walk goes back to the node that called it.',
  'impl-add': 'The node has no children and its flag says it is a left child. Its value is added to the total.',
  'impl-skip': 'The node has no children, but its flag is false. The leaf is reached and returns without changing the total.',
  'impl-descend': 'A node with children is not a leaf, so it adds nothing itself. The walk goes to the left child with flag true, then to the right child with flag false.',
  'impl-done': 'The call from the root has returned, so every node has been visited. The total is the sum of the left leaves.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a binary tree given as nested objects with val, left and right. The output is one number: the sum of the values of every left leaf. A missing child is written as null or left out.',
  'expected-answer': 'A left leaf is a node that has no children and is the left child of its parent. Values of other leaves, and of nodes with children, are not added. If the tree has no left leaf, the answer is 0.',
  'req-left-flag': 'Whether a node is a left leaf depends on how the walk reached it, not on the node alone. The same leaf value counts when it sits under a left link and is ignored under a right link. The walk therefore carries one flag down the tree.',
  'req-root-not-left': 'The root has no parent, so it is never a left child. A tree that is only a root contributes nothing, even though its value may be large.',
  'edge-single-root': 'A tree with only a root has a leaf, but that leaf is not a left child. The total stays at 0. This case checks that the root flag starts as false.',
  'edge-left-chain': 'In a chain that only goes left, the bottom node is the only leaf and it is a left child. Its value is the whole answer. The walk must carry the flag through every level above it.',
  'edge-negative-left': 'Node values can be negative, so a left leaf can lower the total. Here a left leaf of -3 and another of 5 are added, giving 2. A right leaf with a large value is skipped.',
  'edge-right-only': 'In a tree with only right links, every leaf is a right child, so nothing is added. The answer is 0 even though the tree has leaves. This is the case where the flag matters most.',
  'intuition-flag': 'A leaf is only known to be a left child from the step that reached it. Passing a flag down the call costs one extra value per level. The walk then answers the question at each leaf without a second search.',
  'intuition-leaf-test': 'A node is a leaf when both of its children are missing. Only leaves are added, so the test is made on every node before any value is counted. A node with one child is still not a leaf.',
  'chosen-strategy': 'The depth-first walk visits each node once and keeps one flag per call. It runs in O(n) time, and the recursion stack uses O(h) space, where h is the height of the tree.',
}

// Sample inputs used by edge scenes. Each is authored here, not copied from a statement.
export const edgeExamples = {
  'edge-single-root': '{"val":7}',
  'edge-left-chain': '{"val":1,"left":{"val":2,"left":{"val":3}}}',
  'edge-negative-left': '{"val":0,"left":{"val":-3},"right":{"val":2,"left":{"val":5},"right":{"val":-9}}}',
  'edge-right-only': '{"val":4,"right":{"val":6,"right":{"val":-5}}}',
}

// Positions and labels of every node, computed from the input tree.
function layout(root) {
  const positions = new Map()
  let counter = 0
  let maxDepth = 0
  function walk(node, path, depth) {
    if (!node) return
    maxDepth = Math.max(maxDepth, depth)
    walk(node.left, `${path}L`, depth + 1)
    positions.set(path, { x: counter++, y: depth, val: node.val })
    walk(node.right, `${path}R`, depth + 1)
  }
  walk(root, '', 0)
  return { positions, count: counter, maxDepth }
}

// Chooses the frame to draw: the beat's own frame if given, otherwise the first frame of the filter.
function frameFor(scene, beat, run) {
  if (beat?.frame) return { frames: run.frames, frame: beat.frame }
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (!filter) return null
  const own = run.frames.find(filter)
  if (own) return { frames: run.frames, frame: own }
  const sample = sampleRun('{"val":1,"left":{"val":2}}')
  return { frames: sample.frames, frame: sample.frames.find(filter) }
}

// Draws the tree with the current node highlighted, visited nodes tinted, and added left leaves marked.
function TreeFigure({ root, frame, label }) {
  const { positions, count, maxDepth } = layout(root)
  const X = 56
  const Y = 64
  const width = Math.max(1, count) * X + 40
  const height = (maxDepth + 1) * Y + 30
  const coordinate = path => {
    const pos = positions.get(path)
    return pos ? { x: 20 + pos.x * X + X / 2, y: 20 + pos.y * Y } : null
  }
  const visited = new Set(frame?.visited ?? [])
  const leaves = new Set(frame?.leftLeaves ?? [])
  const current = frame?.path ?? null
  return <div style={{ overflow: 'auto', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface)', padding: 8, margin: '8px 0' }}>
    <svg width={width} height={height} role="img" aria-label={label}>
      {[...positions.keys()].filter(path => path !== '').map(path => {
        const from = coordinate(path.slice(0, -1))
        const to = coordinate(path)
        return <line key={`e-${path}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="var(--border)" strokeWidth="2" />
      })}
      {[...positions.entries()].map(([path, pos]) => {
        const { x, y } = coordinate(path)
        const isCurrent = path === current
        const isLeaf = leaves.has(path)
        const seen = visited.has(path)
        const fill = isLeaf ? '#d1fae5' : isCurrent ? '#fee2e2' : seen ? '#dbeafe' : 'var(--surface2)'
        const stroke = isLeaf ? '#10b981' : isCurrent ? '#dc2626' : seen ? '#0284c7' : 'var(--border)'
        return <g key={`n-${path}`}>
          <circle cx={x} cy={y} r={18} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 3 : 2} />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">{pos.val}</text>
          {path.endsWith('L') && <text x={x} y={y - 24} textAnchor="middle" fontSize="10" fill="#0284c7">left</text>}
          {path.endsWith('R') && <text x={x} y={y - 24} textAnchor="middle" fontSize="10" fill="#7c3aed">right</text>}
        </g>
      })}
    </svg>
  </div>
}

// The state the walk is in at this frame: the node, its flag, and the running total.
function StateLine({ frame }) {
  if (!frame) return null
  const where = frame.path === '' ? 'root' : frame.path
  return <p>
    {frame.path == null ? 'Not yet at a node.'
      : frame.val == null ? <>At an empty {where} child, so nothing is added.</>
        : <>Node <output>{frame.val}</output> at {where}, {frame.isLeft ? 'a left child' : 'not a left child'}. Running total: <output>{frame.total}</output>.</>}
  </p>
}

function ImplementationScene({ scene, run, beat }) {
  const found = frameFor(scene, beat, run)
  if (!found) return null
  const { frame } = found
  const root = run.input
  return <>
    <p>{IMPLEMENTATION_TEXT[scene.id]}</p>
    <TreeFigure root={root} frame={frame} label={`Tree at the ${scene.title} step`} />
    <StateLine frame={frame} />
    <p><small>{frame.message}</small></p>
  </>
}

function ExampleScene({ id }) {
  const run = sampleRun(edgeExamples[id])
  const frame = run.frames[run.frames.length - 1]
  return <section aria-label="Edge example">
    <p>{SCENE_TEXT[id]}</p>
    <TreeFigure root={run.input} frame={frame} label="Edge example tree" />
    <p>Result for this example: <output>{run.result}</output></p>
  </section>
}

// Shows the same tree with the leaves that count highlighted at the end of the walk.
function AnswerScene({ run, text }) {
  const frame = run.frames[run.frames.length - 1]
  return <>
    <p>{text}</p>
    <TreeFigure root={run.input} frame={frame} label="Tree with its left leaves marked" />
    <p>Sum of left leaves: <output>{run.result}</output></p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationScene scene={scene} run={run} beat={beat} />
  if (edgeExamples[id]) return <ExampleScene id={id} />
  if (id === 'expected-answer') return <AnswerScene run={run} text={SCENE_TEXT[id]} />
  if (id === 'intuition-flag' || id === 'intuition-leaf-test' || id === 'chosen-strategy') return <p>{SCENE_TEXT[id]}</p>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
