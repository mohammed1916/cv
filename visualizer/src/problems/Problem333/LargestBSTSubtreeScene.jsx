import { useMemo } from 'react'
import { computeLayout, buildEdges, collectNodes } from '../../components/treeUtils'
import { buildNodes } from './algorithm'

// Unique scene for Problem 333: the binary tree drawn with each node's postorder result. Nodes show BST size or a cross,
// the current node is ringed, and edges into BST children are green. It reads only the frame it is given.
const NODE_R = 22

export default function LargestBSTSubtreeScene({ run, step }) {
  const layout = useMemo(() => {
    const root = buildNodes(run.input.values)
    if (!root) return null
    const positions = computeLayout(root, 640, 80)
    let minX = Infinity
    let maxX = -Infinity
    let maxY = 0
    positions.forEach(point => {
      minX = Math.min(minX, point.x)
      maxX = Math.max(maxX, point.x)
      maxY = Math.max(maxY, point.y)
    })
    const pad = 24
    const offset = pad + NODE_R - minX
    const pos = new Map()
    positions.forEach((point, id) => pos.set(id, { x: point.x + offset, y: point.y }))
    return {
      nodes: collectNodes(root),
      edges: buildEdges(root),
      pos,
      width: (maxX - minX) + 2 * (pad + NODE_R),
      height: maxY + NODE_R + pad + 18,
    }
  }, [run.input.values])

  return <div className="bst-scene">
    <div className="bst-readout">
      <span className="bst-stat"><span>Largest BST size so far</span><strong>{step.best}</strong></span>
      <span className="bst-legend">
        <span><i className="bst-dot bst-dot--valid" /> valid BST (size shown)</span>
        <span><i className="bst-dot bst-dot--invalid" /> not a BST (✗ with best size below)</span>
        <span><i className="bst-dot bst-dot--current" /> node being checked</span>
      </span>
    </div>
    {!layout ? <div className="bst-empty">The tree is empty, so the largest BST has size 0.</div> : (
      <div className="bst-tree-wrap">
        <svg width={layout.width} height={layout.height} role="img" aria-label={`binary tree, largest BST size ${step.best}`}>
          {layout.edges.map(({ fromId, toId }) => {
            const a = layout.pos.get(fromId)
            const b = layout.pos.get(toId)
            if (!a || !b) return null
            const childValid = step.computed[toId]?.isBST
            return <line key={`${fromId}-${toId}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke={childValid ? '#22c55e' : 'var(--border)'} strokeWidth={childValid ? 2.5 : 1.5} />
          })}
          {layout.nodes.map(node => {
            const p = layout.pos.get(node.id)
            if (!p) return null
            const result = step.computed[node.id]
            const isCurrent = node.id === step.current
            let fill = 'var(--surface2)'
            let stroke = 'var(--border)'
            if (result) {
              if (result.isBST) { fill = 'rgba(34,197,94,0.18)'; stroke = '#22c55e' }
              else { fill = 'rgba(100,116,139,0.2)'; stroke = 'var(--text-muted)' }
            }
            if (isCurrent) stroke = '#f9e2af'
            return <g key={node.id}>
              <circle cx={p.x} cy={p.y} r={NODE_R} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 3 : 2} />
              <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fill="var(--text)" fontSize={14} fontWeight={600}>{node.val}</text>
              {result && <text x={p.x} y={p.y + NODE_R + 14} textAnchor="middle" fontSize={11} fontWeight={600}
                fill={result.isBST ? '#22c55e' : 'var(--text-muted)'}>{result.isBST ? `BST·${result.size}` : `✗·${result.size}`}</text>}
            </g>
          })}
        </svg>
      </div>
    )}
    <style>{`
      .bst-scene{display:flex;flex-direction:column;gap:10px}
      .bst-readout{display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:12px}
      .bst-stat{display:inline-flex;flex-direction:column;padding:6px 12px;border:1px solid var(--border);border-radius:6px}
      .bst-stat strong{font-size:20px;font-family:monospace;color:#8b5cf6}
      .bst-legend{display:flex;flex-wrap:wrap;gap:10px;color:var(--text-muted)}
      .bst-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:middle}
      .bst-dot--valid{background:#22c55e}
      .bst-dot--invalid{background:#64748b}
      .bst-dot--current{background:#f9e2af;color:#0f172a;}
      .bst-tree-wrap{overflow:auto}
      .bst-empty{color:var(--text-muted);font-size:13px}
    `}</style>
  </div>
}
