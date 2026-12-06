// Scenes for the guided story. Pictures are drawn from the same trace frames the walkthrough uses.
// getLearningSteps is pure (no JSX use), so tests can import it directly from this module.

// Each scene id maps to one operation the trace records. Storyboard aliases point at the nearest real phase.
const PHASE_OF_SCENE = {
  init: 'init',
  start: 'init',
  visit: 'enter',
  enter: 'enter',
  chain: 'chain',
  extend: 'chain',
  pair: 'pair',
  combine: 'pair',
  update_best: 'pair',
  done: 'done',
}

// Our own lead-in for each operation. The frame's own message and reason follow it.
const PHASE_LEAD = {
  init: 'Before any node is read, no chain is known yet and the best length is zero.',
  enter: 'Visiting a node is a descent step. Its children are finished first, so their chains are ready when this node combines them.',
  chain: 'Here the node turns its children into two chains that start at it: one rising by one per step, one falling by one per step.',
  pair: 'A path can bend at this node. It uses two different children, one arm falling into the node and the other rising out of it.',
  done: 'The walk has returned from the root, so every node has been counted and the best length is final.',
}

export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) {
    return [{ title: scene.title, narration: `${scene.title}: this step has no separate operation in the trace. The visit scenes show the same walk.`, frame: null }]
  }
  const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
  if (!frames.length) {
    return [{ title: scene.title, narration: 'This input does not reach this operation, so there is nothing to show for this scene.', frame: null }]
  }
  return frames.map(frame => ({ title: scene.title, narration: `${PHASE_LEAD[phase]} ${frame.why}`, frame }))
}

const RADIUS = 18
const X_GAP = 46
const Y_GAP = 64

// Tree drawn with nodes placed by in-order column and depth. Visited node, joined pair and known chains are marked.
function TreeCanvas({ tree, root, current, pair, known }) {
  const pos = {}
  let column = 0
  let deepest = 0
  const place = (id, depth) => {
    if (id === null || id === undefined) return
    deepest = Math.max(deepest, depth)
    place(tree[id].left, depth + 1)
    pos[id] = { x: column * X_GAP + RADIUS + 4, y: depth * Y_GAP + RADIUS + 4 }
    column += 1
    place(tree[id].right, depth + 1)
  }
  place(root, 0)
  const width = Math.max(column, 1) * X_GAP + RADIUS * 2 + 8
  const height = (deepest + 1) * Y_GAP + RADIUS * 2 + 8
  const edges = []
  Object.keys(pos).forEach(key => {
    const id = Number(key)
    for (const child of [tree[id].left, tree[id].right]) {
      if (child !== null) edges.push([id, child])
    }
  })
  return (
    <svg width={width} height={height} role="img" aria-label="Binary tree with the consecutive-path state">
      {edges.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke="var(--border, #888)" strokeWidth="2" />
      ))}
      {Object.keys(pos).map(key => {
        const id = Number(key)
        const isCurrent = id === current
        const isPair = pair.includes(id)
        const info = known[id]
        const fill = isCurrent ? 'color-mix(in srgb, var(--accent, #22c55e) 35%, var(--surface2))' : isPair ? 'color-mix(in srgb, var(--warning, #d97706) 28%, var(--surface2))' : 'var(--surface)'
        return (
          <g key={id} transform={`translate(${pos[id].x},${pos[id].y})`}>
            <circle r={RADIUS} fill={fill} stroke="var(--border, #888)" strokeWidth={isCurrent || isPair ? 3 : 1} />
            <text textAnchor="middle" dy="5" fill="var(--text)" fontFamily="monospace">{tree[id].val}</text>
            {info && <text textAnchor="middle" y={RADIUS + 13} fill="var(--text-muted)" fontSize="11">{`up ${info.inc} down ${info.dec}`}</text>}
          </g>
        )
      })}
    </svg>
  )
}

export default function LearningScenes({ scene, beat }) {
  const frame = beat?.frame
  if (!frame) return <p role="status">{beat?.narration ?? 'Enter a valid tree to see this scene.'}</p>
  const { tree, root, node, known = {}, pair = [], best, compare } = frame
  return <>
    <TreeCanvas tree={tree} root={root} current={node} pair={pair ?? []} known={known} />
    <p>{frame.message}</p>
    {compare && <p>{compare.left.label}: <strong>{compare.left.value}</strong> {compare.op} {compare.right.label.toLowerCase()}: <strong>{compare.right.value}</strong>. {compare.verdict}</p>}
    <p role="status">Longest consecutive path so far: <strong>{best}</strong> nodes.</p>
  </>
}
