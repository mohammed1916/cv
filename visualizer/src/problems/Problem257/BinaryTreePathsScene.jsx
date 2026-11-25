import { computeLayout } from '../../components/treeUtils'
import './BinaryTreePathsVisualizer.css'

// Unique scene for Problem 257: the tree drawn at its heap-slot positions, the active node,
// the nodes on the current path, and the completed root-to-leaf paths. It reads only the frame it is given.
const CANVAS_W = 520
const NODE_R = 22
const LEVEL_H = 80

function flatten(root) {
  const nodes = []
  const walk = node => {
    if (!node) return
    nodes.push(node)
    walk(node.left)
    walk(node.right)
  }
  walk(root)
  return nodes
}

export default function BinaryTreePathsScene({ run, step }) {
  const root = run.tree.root
  const nodes = flatten(root)
  const positions = computeLayout(root, CANVAS_W, LEVEL_H)
  const deepest = Math.max(0, ...[...positions.values()].map(pos => pos.y))
  const canvasH = deepest + NODE_R + 40
  const onPath = new Set(step.onPath)
  const edges = nodes.flatMap(node => [node.left, node.right].filter(Boolean).map(child => ({ from: node.id, to: child.id })))

  return <div className="btp-viz-panel">
    <div className="btp-canvas" style={{ width: CANVAS_W, height: canvasH }}>
      <svg style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }} width={CANVAS_W} height={canvasH}>
        {edges.map(({ from, to }) => {
          const a = positions.get(from)
          const b = positions.get(to)
          if (!a || !b) return null
          const isOnPath = onPath.has(from) && onPath.has(to)
          return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
            stroke={isOnPath ? '#f38ba8' : 'var(--code-line)'} strokeWidth={isOnPath ? 2.5 : 1.5} />
        })}
      </svg>
      {nodes.map(node => {
        const pos = positions.get(node.id)
        if (!pos) return null
        const isActive = step.activeId === node.id
        const isOnPath = onPath.has(node.id)
        return <div key={node.id} style={{ position: 'absolute', left: pos.x - NODE_R, top: pos.y - NODE_R }}>
          <div className={`btp-node ${isActive ? 'active' : ''} ${isOnPath ? 'on-path' : ''}`}>{node.val}</div>
        </div>
      })}
    </div>
    <div className="btp-status">{step.message || 'Ready.'}</div>
    <div className="btp-state-panel">
      <div className="btp-metric">
        <span className="btp-label">Current path</span>
        <div className="btp-path-display">{step.pathStack.length > 0 ? `[${step.pathStack.join(', ')}]` : '[]'}</div>
      </div>
      <div className="btp-metric">
        <span className="btp-label">Completed paths ({step.completed.length} of {run.result.length})</span>
        <div className="btp-paths-list">
          {step.completed.length > 0
            ? step.completed.map((text, index) => <div key={index} className="btp-path-item">"{text}"</div>)
            : <span className="btp-empty">none yet</span>}
        </div>
      </div>
      <div className="btp-legend">
        <div className="btp-legend-item"><div className="btp-dot active" />Active node</div>
        <div className="btp-legend-item"><div className="btp-dot on-path" />On path</div>
      </div>
    </div>
  </div>
}
