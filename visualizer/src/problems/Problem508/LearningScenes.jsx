// Scenes for the guided story. Every picture reads the trace frame it is given: the tree state, the sums
// finished so far, the frequency map and the current node. Scenes for edge inputs run their own small trace.
import { buildTrace, parseInput } from './algorithm.js'

const WIDTH = 760
const ROW = 84

// The walkthrough narration for each scene. Frame scenes add the solver's own message for that frame.
export const SCENE_TEXT = {
  'input-output': 'The input is a level-order list: the root comes first, then the children of each node from left to right, with null for a missing child. The output is every subtree sum that occurs most often, in ascending order.',
  'req-subtree-sum': 'A subtree sum is the total of every value in the subtree rooted at one node, including that node. Values can be negative, so a larger subtree is not always a larger sum.',
  'req-count-ties': 'Several different sums can share the highest frequency. Every one of them is part of the answer, so the method must keep all the tied sums rather than only the first one it finds.',
  'walk-visit': 'Visit a node before its children. Its subtree sum needs both child sums, so the recursion goes into the left child and then the right child before this node can be finished.',
  'walk-empty-child': 'A missing child returns 0 straight away. Nothing is counted for it, and its parent adds that 0 to its own sum.',
  'walk-combine': 'When both children have returned, the node sum is its value plus the two child sums. Each node is combined exactly once, after its children are done.',
  'walk-count': 'The finished sum goes into the frequency map, and the same sum is returned to the parent. The map keeps one count for every distinct sum.',
  'select-best': 'After the recursion ends, the largest count in the map is found. Only sums that reach that count can be in the answer.',
  'done-result': 'Return every sum whose count equals the largest count. The tied sums are listed in ascending order.',
  'edge-single-node': 'With a single node there is only one subtree, so its sum is its own value and that is the only sum counted.',
  'edge-tie': 'In [1,-2,3] the three subtree sums are -2, 3 and 2 (the root, 1 + -2 + 3). Each appears once, so all three tie and all three are returned.',
}

// Frame scenes: each one shows every frame of one phase.
const FRAME_PHASE = {
  'walk-visit': 'enter',
  'walk-empty-child': 'base',
  'walk-combine': 'combine',
  'walk-count': 'count',
  'select-best': 'select',
  'done-result': 'done',
}

// Edge scenes run their own input, so the picture is never empty for the user.
const EDGE_INPUT = {
  'edge-single-node': '[7]',
  'edge-tie': '[1,-2,3]',
}

// Position of each node: x follows in-order position, y follows depth.
function layout(root) {
  const nodes = []
  let slot = 0
  let maxDepth = 0
  function walk(node, depth) {
    if (!node) return
    maxDepth = Math.max(maxDepth, depth)
    walk(node.left, depth + 1)
    nodes.push({ node, depth, slot })
    slot += 1
    walk(node.right, depth + 1)
  }
  walk(root, 0)
  const total = Math.max(slot, 1)
  const positions = new Map()
  for (const entry of nodes) {
    positions.set(entry.node.id, { x: ((entry.slot + 1) * WIDTH) / (total + 1), y: 36 + entry.depth * ROW })
  }
  const edges = []
  for (const entry of nodes) {
    for (const child of [entry.node.left, entry.node.right]) {
      if (child) edges.push([entry.node.id, child.id])
    }
  }
  return { nodes, positions, edges, height: 36 + (maxDepth + 1) * ROW + 24 }
}

const sumOf = node => (node ? node.val + sumOf(node.left) + sumOf(node.right) : 0)

// Draws the tree. Nodes with a finished sum show it. The current node is blue. For an empty-child step
// the missing slot is drawn as a dashed box that holds 0.
function TreeView({ tree, sums = {}, current = null, parentId = null, side = null, label }) {
  const { nodes, positions, edges, height } = layout(tree)
  const missing = parentId !== null && side ? positions.get(parentId) : null
  const boxX = missing ? missing.x + (side === 'left' ? -44 : 44) : 0
  const boxY = missing ? missing.y + 58 : 0
  return <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label={label}
    style={{ width: '100%', height: 'auto', maxHeight: 360, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)' }}>
    {edges.map(([from, to]) => {
      const a = positions.get(from)
      const b = positions.get(to)
      return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border)" strokeWidth="2" />
    })}
    {missing && <g>
      <line x1={missing.x} y1={missing.y} x2={boxX} y2={boxY} stroke="#0284c7" strokeDasharray="4 3" strokeWidth="2" />
      <rect x={boxX - 16} y={boxY - 12} width="32" height="24" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeDasharray="3 2" />
      <text x={boxX} y={boxY} textAnchor="middle" dy="0.35em" fontFamily="monospace" fontSize="12" fill="#0c4a6e">0</text>
    </g>}
    {nodes.map(({ node }) => {
      const pos = positions.get(node.id)
      const isCurrent = current === node.id
      const hasSum = sums[node.id] !== undefined
      const fill = isCurrent ? '#dbeafe' : hasSum ? '#d1fae5' : 'var(--surface2)'
      const stroke = isCurrent ? '#0284c7' : hasSum ? '#10b981' : 'var(--border)'
      return <g key={node.id}>
        <circle cx={pos.x} cy={pos.y} r={isCurrent ? 26 : 22} fill={fill} stroke={stroke} strokeWidth="2" />
        <text x={pos.x} y={pos.y} textAnchor="middle" dy="0.35em" fontFamily="monospace" fontSize="13" fontWeight="700" fill="#111827">{node.val}</text>
        {hasSum && <text x={pos.x} y={pos.y + 38} textAnchor="middle" fontFamily="monospace" fontSize="12" fill="#047857">Σ {sums[node.id]}</text>}
      </g>
    })}
  </svg>
}

// The frequency map as chips. The best count is amber. The sum just counted has a blue outline.
function Counts({ counts = [], best = null, latest = null }) {
  if (!counts.length) return <small>no sums counted yet</small>
  return <div aria-label="Frequency map" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {counts.map(({ sum, count }) => <span key={sum} style={{
      fontFamily: 'monospace', fontSize: 12, padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)',
      background: best !== null && count === best ? '#fef3c7' : 'var(--surface)', color: 'var(--text)',
      outline: latest === sum ? '2px solid #0284c7' : 'none',
    }}>sum {sum}: {count}</span>)}
  </div>
}

// The final state of a run: the whole tree with every sum, the full frequency map and the answer.
function FinalState({ view }) {
  const last = view.frames.at(-1)
  return <>
    <TreeView tree={view.tree} sums={last.sums} label="Tree with every subtree sum" />
    <Counts counts={last.counts} best={last.best} />
    <p>Answer for this input: <output>{`[${view.result.join(', ')}]`}</output></p>
  </>
}

// One frame of a phase, with the tree, the map and the solver's own explanation of that moment.
function FrameState({ frame, view }) {
  const counted = frame.phase === 'count' ? frame.total : null
  return <>
    <TreeView tree={view.tree} sums={frame.sums} current={frame.nodeId} parentId={frame.parentId ?? null} side={frame.side ?? null} label={`Tree at step ${frame.phase}`} />
    <Counts counts={frame.counts} best={frame.best} latest={counted} />
    <p>{frame.why}</p>
    {frame.result && <p>Answer so far: <output>{`[${frame.result.join(', ')}]`}</output></p>}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const view = beat?.run ?? run
  const text = SCENE_TEXT[id] ?? scene.description ?? scene.title

  if (FRAME_PHASE[id]) {
    if (!beat?.frame) return <p>{text}</p>
    return <>
      <p>{text}</p>
      <FrameState frame={beat.frame} view={view} />
    </>
  }

  if (id === 'input-output' || id === 'req-subtree-sum' || id === 'req-count-ties' || id in EDGE_INPUT) {
    return <>
      <p>{text}</p>
      {id === 'req-subtree-sum' && view.tree && <p>For the root: {view.tree.val} + {sumOf(view.tree.left)} + {sumOf(view.tree.right)} = {sumOf(view.tree)}.</p>}
      <FinalState view={view} />
    </>
  }

  return <p>{text}</p>
}

// Steps for the journey: one beat per frame of a phase, or one beat for a plain narrated scene.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (EDGE_INPUT[scene.id]) {
    const sample = buildTrace(parseInput(EDGE_INPUT[scene.id]))
    return [{ title: scene.title, narration: `${text} Answer: [${sample.result.join(', ')}].`, run: sample }]
  }
  const phase = FRAME_PHASE[scene.id]
  if (phase) {
    return run.frames.filter(frame => frame.phase === phase).map(frame => ({
      title: scene.title,
      narration: `${text} ${frame.message}`,
      frame,
    }))
  }
  return text ? [{ title: scene.title, narration: text }] : []
}
