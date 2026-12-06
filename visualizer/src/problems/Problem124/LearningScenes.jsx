// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const NODE_R = 18

// Scene ids and the trace frames each one shows. Frames come from run.frames, so the picture matches the code line.
export const SCENE_FILTERS = {
  'tree-setup': frame => frame.phase === 'init',
  'descend-left': frame => frame.phase === 'recurse' && !('rawLeftGain' in frame),
  'clamp-branch': frame => frame.phase === 'recurse' && 'rawLeftGain' in frame,
  'turnaround-sum': frame => frame.phase === 'compute',
  'update-best': frame => frame.phase === 'update',
  'return-single': frame => frame.phase === 'return',
  'result': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'tree-setup': 'The tree arrives as a level-order array, and the code starts at the root with max_sum set to negative infinity. Nothing has been compared yet, so the best sum is still unknown.',
  'descend-left': 'Before a node can judge its own path, it asks its left child for a gain. The recursion goes down first and only then does the node do its arithmetic.',
  'clamp-branch': 'A child can return a negative gain. The code replaces it with max(gain, 0), so a branch that lowers the sum is simply dropped.',
  'turnaround-sum': 'A path that bends at this node joins its left branch, the node itself, and its right branch. The sum is the node value plus the two kept gains.',
  'update-best': 'The turnaround sum is compared with max_sum. If it is larger, it becomes the new best, and that path is remembered.',
  'return-single': 'The parent can extend only one branch. The node therefore returns its value plus the larger kept gain, and the other branch stays behind.',
  'result': 'Every node has been visited, so max_sum holds the best path sum over all nodes. The highlighted path is one witness for that sum.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = SCENE_FILTERS[scene.id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

// Draws the tree at the frame's moment. The current node is filled, the kept turnaround path is outlined,
// and each node shows the single-branch gain it has returned so far.
function TreeView({ run, frame }) {
  const { nodes, edges, positions, width, height } = run
  const current = frame.nodeId
  const path = new Set(frame.currentTurnaroundPath ?? [])
  const best = new Set(frame.bestPathNodes ?? [])
  const gains = frame.gainMap ?? {}
  return <svg role="img" aria-label="Binary tree at this step" viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width, display: 'block', margin: '8px 0' }}>
    {edges.map(edge => {
      const a = positions.get(edge.fromId)
      const b = positions.get(edge.toId)
      const onPath = path.has(edge.fromId) && path.has(edge.toId)
      return <line key={`${edge.fromId}-${edge.toId}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
        stroke={onPath ? 'var(--primary)' : 'var(--border)'} strokeWidth={onPath ? 4 : 2} />
    })}
    {nodes.map(node => {
      const p = positions.get(node.id)
      const isCurrent = node.id === current
      const fill = isCurrent ? 'var(--primary)' : best.has(node.id) ? 'var(--surface-alt, #eef)' : 'var(--surface)'
      const ink = isCurrent ? 'var(--on-primary, #fff)' : 'var(--text)'
      return <g key={node.id}>
        <circle cx={p.x} cy={p.y} r={NODE_R} fill={fill} stroke="var(--border)" strokeWidth={best.has(node.id) ? 3 : 1.5} />
        <text x={p.x} y={p.y + 5} textAnchor="middle" fontFamily="monospace" fontSize="13" fill={ink}>{node.val}</text>
        {gains[node.id] !== undefined && <text x={p.x + NODE_R + 2} y={p.y - NODE_R} fontFamily="monospace" fontSize="11" fill="var(--text)">g={gains[node.id]}</text>}
      </g>
    })}
  </svg>
}

// Shows the arithmetic of the current frame as one readable line.
function Arithmetic({ frame }) {
  if (frame.phase === 'compute' || frame.phase === 'update') {
    return <p>Turnaround at node {frame.nodeVal}: {frame.nodeVal} + {frame.leftGain ?? 0} (left) + {frame.rightGain ?? 0} (right) = <output>{frame.pathThrough}</output>. Best so far: <output>{frame.maxSum === -Infinity ? '-∞' : frame.maxSum}</output>.</p>
  }
  if (frame.phase === 'return') {
    return <p>Return to parent: {frame.nodeVal} + max({frame.leftGain}, {frame.rightGain}) = <output>{frame.singleBranchGain}</output>.</p>
  }
  if (frame.phase === 'done') {
    return <p>Maximum path sum: <output>{frame.maxSum}</output>.</p>
  }
  if (frame.rawLeftGain !== undefined) {
    return <p>Left gain {frame.rawLeftGain} becomes max({frame.rawLeftGain}, 0) = <output>{frame.leftGain}</output>.</p>
  }
  return <p>Node {frame.nodeVal} asks its left subtree for a gain before going further.</p>
}

export default function LearningScenes({ scene, run }) {
  const steps = getLearningSteps({ scene, run })
  const text = SCENE_TEXT[scene.id] ?? scene.title
  if (!run) return <p>{text}</p>
  if (!steps.length) return <>
    <p>{text}</p>
    <p>This step does not run for the current input.</p>
  </>
  return <>
    <p>{text}</p>
    <ol>{steps.map((step, index) => <li key={index}>
      <p>{step.frame.message}</p>
      <TreeView run={run} frame={step.frame} />
      <Arithmetic frame={step.frame} />
    </li>)}</ol>
  </>
}
