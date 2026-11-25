import { buildTree } from './algorithm'

// Unique scene for Problem 337: the binary tree with each node's (rob, skip) pair as the DFS finishes it,
// the node being entered or combined, and the robbed nodes at the end. It reads only the frame it is given.
const W = 640
const LEVEL_H = 78
const R = 22

// Node positions use in-order rank for x and depth for y. The tree is rebuilt from the input,
// so ids match the frames' entry indices.
function layout(root) {
  const positions = new Map()
  const order = []
  const depths = new Map()
  const walk = (node, depth) => {
    if (!node) return
    walk(node.left, depth + 1)
    order.push(node)
    depths.set(node.id, depth)
    walk(node.right, depth + 1)
  }
  walk(root, 0)
  order.forEach((node, rank) => positions.set(node.id, { x: ((rank + 1) / (order.length + 1)) * W, y: 36 + depths.get(node.id) * LEVEL_H }))
  return { positions, nodes: order, height: 36 + (Math.max(0, ...depths.values())) * LEVEL_H + 40 }
}

export default function HouseRobberIIIScene({ run, step }) {
  const root = buildTree(run.input)
  if (!root) return <div className="hr-scene"><span className="hr-empty">The tree is empty, so no house can be robbed.</span><style>{'.hr-empty{color:var(--text-muted);font-size:12px}'}</style></div>
  const { positions, nodes, height } = layout(root)
  const robbed = new Set(step.robbed)
  const edges = nodes.flatMap(node => [node.left, node.right].filter(Boolean).map(child => ({ from: node.id, to: child.id })))
  const pair = id => step.dp[id]

  return <div className="hr-scene">
    <svg className="hr-svg" viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Binary tree with rob and skip values">
      {edges.map(({ from, to }) => <line key={`${from}-${to}`} x1={positions.get(from).x} y1={positions.get(from).y} x2={positions.get(to).x} y2={positions.get(to).y} className="hr-edge" />)}
      {nodes.map(node => {
        const p = positions.get(node.id)
        const current = step.nodeId === node.id
        const done = pair(node.id)
        const cls = `hr-node${current ? ' hr-node--current' : ''}${robbed.has(node.id) ? ' hr-node--robbed' : ''}`
        return <g key={node.id} className={cls}>
          <circle cx={p.x} cy={p.y} r={R} />
          <text x={p.x} y={p.y + 4} textAnchor="middle" className="hr-val">{node.val}</text>
          {done && <text x={p.x} y={p.y + R + 14} textAnchor="middle" className="hr-pair">({done.rob}, {done.skip})</text>}
        </g>
      })}
    </svg>
    <div className="hr-status" aria-label="Current step">
      {step.phase === 'done'
        ? `Answer ${step.answer}. Robbed nodes: ${step.robbed.map(id => nodes.find(n => n.id === id)?.val).join(', ') || 'none'}.`
        : step.phase === 'base' ? 'Empty child: (0, 0).'
          : step.nodeId !== null ? `Node ${nodes.find(n => n.id === step.nodeId)?.val} at entry ${step.nodeId}. Its pair appears once both children are done.`
            : 'Waiting for the root.'}
    </div>
    <style>{`
      .hr-scene{display:flex;flex-direction:column;gap:10px}
      .hr-svg{width:100%;max-height:420px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
      .hr-edge{stroke:#94a3b8;stroke-width:1.5}
      .hr-node circle{fill:var(--surface);stroke:#94a3b8;stroke-width:1.5}
      .hr-node--current circle{fill:#fbbf24;stroke:#f59e0b;stroke-width:3}
      .hr-node--robbed circle{fill:#86efac;stroke:#16a34a;stroke-width:2.5}
      .hr-val{font-size:13px;font-weight:700;fill:var(--text)}
      .hr-pair{font-size:11px;fill:#0b7db0;font-weight:700}
      .hr-status{font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
