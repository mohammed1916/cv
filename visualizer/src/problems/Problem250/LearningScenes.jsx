// Scenes for the guided story. Implementation scenes are drawn from the trace frames of the run the walkthrough uses,
// and the opening scenes use an authored sample tree (not taken from a problem statement).
import { buildTrace, code } from './algorithm.js'

export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'subtree-meaning'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['post-order-idea'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-visit', 'impl-mismatch', 'impl-count', 'impl-finish'] },
]

// Authored sample tree in level order. Index 2 holds a value that differs from its right child, so every phase appears.
const SAMPLE = [7, 7, 3, 7, 7, null, 7]
const sampleRun = buildTrace(SAMPLE)

// Each implementation scene shows the frames of one kind, matching the pseudocode line it names.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-mismatch': frame => frame.phase === 'mismatch',
  'impl-count': frame => frame.phase === 'count',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start the count at 0. The check then begins at the root, index 0.',
  'impl-visit': 'Entering a node marks it as being checked. Its children are checked before it is judged, so the frame shows the node, not a verdict yet.',
  'impl-mismatch': 'A child subtree failed, or a child value differs from this node. The subtree is not univalue, so the count stays put and the function returns false.',
  'impl-count': 'Both child subtrees passed and every child matches this node. The subtree is univalue, so the count goes up by one.',
  'impl-finish': 'The root has been checked, so every node was visited once. The count is the answer.',
}

// Narration for the scenes that do not replay a run.
const SCENE_TEXT = {
  'input-output': 'The tree is given as a level-order array. Index i has its left child at 2i + 1 and its right child at 2i + 2, and null marks an empty slot. The answer is how many subtrees hold one value throughout.',
  'subtree-meaning': 'A subtree is a node together with every node below it. Node 1 below has two descendants, so its subtree has three nodes. All three hold 7, so that subtree is univalue. A single node always counts, because it has no value to disagree with.',
  'post-order-idea': 'Each subtree depends on its children, so the children must be settled first. The order below visits each node after both of its children. Each subtree is judged at the moment its own turn comes.',
}

const depthOf = index => Math.floor(Math.log2(index + 1))
const present = (values, i) => i < values.length && values[i] !== null
const inSubtree = (j, root) => {
  let k = j
  while (k > root) k = (k - 1) >> 1
  return k === root
}
function postOrder(values, i, out = []) {
  if (!present(values, i)) return out
  postOrder(values, 2 * i + 1, out)
  postOrder(values, 2 * i + 2, out)
  out.push(i)
  return out
}

const FILL = { empty: 'var(--surface)', pending: 'var(--surface)', visiting: '#bfdbfe', uni: '#86efac', mixed: '#fecaca' }

// Draws the tree in heap layout. status colours each node, focus outlines the node being checked,
// and compare outlines the child the current comparison uses.
function TreeDiagram({ values, status, focus = null, compare = null, dimmed = null, label }) {
  const n = values.length
  const levels = n ? depthOf(n - 1) + 1 : 1
  const W = 420
  const ROW = 58
  const R = 15
  const H = 26 + (levels - 1) * ROW + 26
  const pos = i => {
    const d = depthOf(i)
    const slots = 2 ** d
    return { x: (((i + 1 - slots) + 0.5) / slots) * W, y: 26 + d * ROW }
  }
  const childUsed = compare && focus !== null ? (compare.left.label === 'Left child' ? 2 * focus + 1 : 2 * focus + 2) : null
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ width: '100%', maxWidth: 420, height: 'auto' }}>
    {values.map((_, i) => {
      if (i === 0 || !present(values, i) || !present(values, (i - 1) >> 1)) return null
      const from = pos((i - 1) >> 1)
      const to = pos(i)
      return <line key={`e${i}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="#94a3b8" strokeWidth="1.5" opacity={dimmed && !dimmed(i) ? 0.3 : 1} />
    })}
    {values.map((value, i) => {
      const { x, y } = pos(i)
      const state = status ? (status[i] ?? 'empty') : (value === null ? 'empty' : 'pending')
      const isFocus = i === focus
      const isChild = i === childUsed
      const faded = dimmed && !dimmed(i)
      return <g key={`n${i}`} opacity={faded ? 0.3 : 1}>
        <circle cx={x} cy={y} r={R} fill={FILL[state]} stroke={isFocus ? '#2563eb' : isChild ? '#7c3aed' : '#334155'} strokeWidth={isFocus || isChild ? 3 : 1.2} strokeDasharray={value === null ? '4 3' : undefined} />
        <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">{value === null ? '–' : value}</text>
        <text x={x} y={y + R + 11} textAnchor="middle" fontSize="9" fill="#64748b">#{i}</text>
      </g>
    })}
  </svg>
}

const Legend = () => <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Blue outline: node being checked. Purple outline: child used in the comparison. Green: univalue. Red: not univalue. Grey: not yet checked. Dashed: empty slot.</p>

function ArrayStrip({ values }) {
  return <div aria-label="Level-order array" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, i) => <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'monospace' }}>
      <span style={{ minWidth: 30, textAlign: 'center', padding: '3px 5px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>{value === null ? 'null' : value}</span>
      <small>{i}</small>
    </span>)}
  </div>
}

function IntroScene() {
  return <>
    <ArrayStrip values={SAMPLE} />
    <TreeDiagram values={SAMPLE} label="Sample tree in heap layout" />
    <p>The same tree as a level-order array. Index 0 is the root. Here every value of a subtree is compared with the value of its top node.</p>
  </>
}

function SubtreeScene() {
  const root = 1
  const members = SAMPLE.map((_, j) => j).filter(j => present(SAMPLE, j) && inSubtree(j, root))
  return <>
    <TreeDiagram values={SAMPLE} dimmed={j => members.includes(j)} focus={root} label="Subtree rooted at node 1" />
    <p>Highlighted: the subtree rooted at node 1, which holds nodes {members.join(', ')}. Every node in it holds 7, so it counts. Faded nodes are outside this subtree.</p>
  </>
}

function PostOrderScene() {
  const order = postOrder(SAMPLE, 0)
  return <>
    <TreeDiagram values={SAMPLE} label="Sample tree in heap layout" />
    <p>Order of checks: {order.map(i => `#${i}`).join(' → ')}. Each node appears after its children, which is why one pass is enough.</p>
  </>
}

// Shows the frame of this scene: the tree state, the pseudocode line, and the reason.
function ImplementationScene({ id, run, beat }) {
  const frame = beat?.frame
  if (!frame) return <p>This step does not run for the current input.</p>
  const values = beat.values ?? run.input
  const line = code[frame.activeLine - 1]
  return <>
    <TreeDiagram values={values} status={frame.status} focus={frame.node ?? null} compare={frame.compare} label={`Frame for ${id}`} />
    <Legend />
    {frame.compare && <p>Comparison: {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()} {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <p>Code line {frame.activeLine}: <code>{line}</code></p>
    <p>Count so far: <strong>{frame.count}</strong></p>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const filter = IMPLEMENTATION_FILTERS[id]
  if (filter) {
    const own = run.frames.filter(filter)
    const source = own.length ? run : sampleRun
    const frames = own.length ? own : sampleRun.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[id]} ${frame.message}`, frame, values: source.input }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (id === 'input-output') return <IntroScene />
  if (id === 'subtree-meaning') return <SubtreeScene />
  if (id === 'post-order-idea') return <PostOrderScene />
  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationScene id={id} run={run} beat={beat} />
  return null
}
