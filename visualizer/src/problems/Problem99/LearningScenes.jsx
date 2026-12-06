// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const W = 560
const LEVEL = 58

// Authored edge inputs (own examples, not statement examples). Each one is a valid tree with one swap.
export const edgeExamples = [
  { sceneId: 'edge-three-nodes', label: 'Three nodes, swap at the root', input: '[3,1,2]' },
  { sceneId: 'edge-adjacent-inorder', label: 'One drop: neighbours in sorted order', input: '[3,2,8,1,5,7,9]' },
  { sceneId: 'edge-far-apart', label: 'Two drops: values far apart', input: '[5,8,2,1,3,7,9]' },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-init': frame => frame.phase === 'init',
  'impl-push-left': frame => frame.phase === 'inorder' && frame.activeLine === 6,
  'impl-pop': frame => frame.phase === 'inorder' && frame.activeLine === 7,
  'impl-compare': frame => frame.phase === 'compare',
  'impl-violation': frame => frame.phase === 'violation',
  'impl-swap': frame => frame.phase === 'swap',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-init': 'Start with an empty stack, no previous node, and no violation recorded.',
  'impl-push-left': 'Walk left as far as possible, pushing each node so it waits for its turn.',
  'impl-pop': 'Pop the top node, because it is the next value in in-order sequence.',
  'impl-compare': 'Compare the popped value with the previous one, since the in-order list must increase.',
  'impl-violation': 'A drop is recorded: the first drop stores the earlier node, and every drop stores the later node.',
  'impl-swap': 'Exchange the two stored values; the tree keeps its shape.',
  'impl-done': 'The in-order list is increasing again, so the tree is a valid binary search tree.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a level-order array in which null marks a missing child. The output is the same tree with the two swapped values put back in place. The shape of the tree never changes.',
  'req-two-swapped': 'In a valid binary search tree, every value in the left subtree is smaller than its node and every value in the right subtree is larger. Here two values have traded places, so two nodes sit in the wrong position. Only the values move; no node changes its children.',
  'req-sorted-inorder': 'Reading a valid tree in order, left then node then right, gives an increasing list. The list below is the in-order reading of the input, and any step that goes down is a sign of the mistake. The walk uses this list as its ruler.',
  'intuition-violations': 'Swapping two values in the in-order list creates either one drop or two drops. A drop is a neighbouring pair where the earlier value is larger. The first drop gives the first node, and the last drop gives the second node.',
  'chosen-strategy': 'The walk reads each node once and keeps only a stack and the previous node, so the time is O(n) and the extra space is O(h). The swap happens once at the end, so the shape is never touched.',
  'edge-three-nodes': 'In [3,1,2] the in-order list is 1, 3, 2, so the single drop is from 3 to 2. The root is one of the swapped nodes here, which shows that the walk must check every node, including the root.',
  'edge-adjacent-inorder': 'In [3,2,8,1,5,7,9] the in-order list has one drop, from 5 to 3. Those two values are neighbours in sorted order, so the swap is local. The first and the last drop are the same pair in this case.',
  'edge-far-apart': 'In [5,8,2,1,3,7,9] the in-order list has two drops, 8 before 3 and 7 before 2. The first drop gives 8 as the first node, and the last drop gives 2 as the second node. Swapping them restores the sorted list.',
}

const ROLE_COLOR = {
  first: { fill: '#ffedd5', stroke: '#ea580c', label: 'first' },
  second: { fill: '#fee2e2', stroke: '#dc2626', label: 'second' },
  previous: { fill: '#ede9fe', stroke: '#7c3aed', label: 'previous' },
  current: { fill: '#dbeafe', stroke: '#2563eb', label: 'current' },
}

const roleOf = (id, frame) => {
  if (!frame) return null
  if (id === frame.firstId) return 'first'
  if (id === frame.secondId) return 'second'
  if (id === frame.prevId) return 'previous'
  if (id === frame.currentId) return 'current'
  return null
}

// Draws the tree shape from the run's static layout, with the values given for this picture.
function TreeSnapshot({ run, values, frame = null, stack = [], caption }) {
  const nodes = run.nodes
  const stepX = W / (nodes.length + 1)
  const radius = Math.max(8, Math.min(20, stepX * 0.42))
  const depth = Math.max(...nodes.map(node => node.y)) + 1
  const height = depth * LEVEL + 12
  const byId = new Map(nodes.map(node => [node.id, node]))
  const pos = node => ({ x: node.x * stepX, y: node.y * LEVEL + 30 })
  const edges = nodes.flatMap(node => [node.left, node.right].filter(id => id !== null).map(id => ({ from: node, to: byId.get(id) })))
  const stackSet = new Set(stack)
  return <figure style={{ margin: '8px 0' }}>
    <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label={caption || 'Binary tree'} style={{ width: '100%', maxHeight: 280 }}>
      {edges.map(({ from, to }) => {
        const a = pos(from)
        const b = pos(to)
        return <line key={`${from.id}-${to.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border)" strokeWidth="2" />
      })}
      {nodes.map(node => {
        const p = pos(node)
        const role = roleOf(node.id, frame)
        const color = role ? ROLE_COLOR[role] : null
        const fill = color ? color.fill : 'var(--surface)'
        const stroke = color ? color.stroke : stackSet.has(node.id) ? '#0d9488' : 'var(--border)'
        return <g key={node.id} transform={`translate(${p.x},${p.y})`}>
          <circle r={radius} fill={fill} stroke={stroke} strokeWidth={role ? 3 : 2} />
          <text textAnchor="middle" dy="4" fontSize={radius < 12 ? 9 : 13} fontWeight="700" fill="var(--text)">{values[node.id]}</text>
          {role && <text textAnchor="middle" y={radius + 11} fontSize="9" fill="var(--text-muted)">{ROLE_COLOR[role].label}</text>}
        </g>
      })}
    </svg>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

// The in-order reading of the run's values. Each drop (earlier value larger) is highlighted.
function InorderList({ run, values }) {
  const list = run.nodes.map(node => ({ id: node.id, value: values[node.id] }))
  return <div aria-label="In-order values" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center', margin: '8px 0' }}>
    {list.map((item, i) => {
      const drop = i > 0 && list[i - 1].value > item.value
      return <span key={item.id} style={{
        fontFamily: 'monospace', fontWeight: 700, padding: '3px 8px', borderRadius: 6,
        border: '1px solid var(--border)', background: drop ? 'var(--primary)' : 'var(--surface)',
        color: drop ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{item.value}</span>
    })}
  </div>
}

// The values just before the swap: the swap frame already holds the exchanged values, so swap them back.
function valuesBefore(frame) {
  const before = frame.vals.slice()
  if (frame.firstId !== null && frame.secondId !== null) {
    const held = before[frame.firstId]
    before[frame.firstId] = before[frame.secondId]
    before[frame.secondId] = held
  }
  return before
}

function StackChips({ run, ids, values }) {
  if (!ids.length) return <small>stack is empty</small>
  return <div aria-label="Stack" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Stack (top on right):</span>
    {ids.map((id, index) => <span key={index} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>{values[id]}</span>)}
  </div>
}

// One picture per matching frame. Each picture uses that frame's own values, stack and roles.
function FrameSnapshots({ run, frames }) {
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.phase === 'swap'
      ? <>
        <TreeSnapshot run={run} values={valuesBefore(frame)} frame={frame} caption="Before the exchange" />
        <TreeSnapshot run={run} values={frame.vals} frame={frame} caption="After the exchange" />
      </>
      : <TreeSnapshot run={run} values={frame.vals} frame={frame} stack={frame.stackIds} caption={frame.phase === 'done' ? 'Final tree' : undefined} />}
    {frame.compare && <p><output>{frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}</output>: {frame.compare.verdict}</p>}
    <StackChips run={run} ids={frame.stackIds} values={frame.vals} />
  </li>)}</ol>
}

// Edge examples: the tree, its in-order drops, and the tree after the swap.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <TreeSnapshot run={sample} values={sample.input} caption="Input tree" />
    <InorderList run={sample} values={sample.input} />
    <TreeSnapshot run={sample} values={sample.result} caption="Restored tree" />
  </section>
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>Run the input to see this step.</p>

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <FrameSnapshots run={run} frames={frames} />
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'req-two-swapped') return <>
    <p>{SCENE_TEXT[id]}</p>
    <TreeSnapshot run={run} values={run.input} caption="Input tree (values as given)" />
  </>

  if (id === 'req-sorted-inorder' || id === 'intuition-violations') return <>
    <p>{SCENE_TEXT[id]}</p>
    <InorderList run={run} values={run.input} />
  </>

  return <p>{SCENE_TEXT[id]}</p>
}

// Narration beats for one scene. Implementation scenes add the frame's own message and reason.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message} ${frame.why}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
