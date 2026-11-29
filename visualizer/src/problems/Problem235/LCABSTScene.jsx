import { buildTree, computeLayout, collectNodes, buildEdges } from '../../components/treeUtils'

// Unique visual for Problem 235: the BST drawn as a tree, with the walk-down path, the current node,
// the p and q targets, and the split point. Every state is also written out as text.
const CANVAS_W = 520
const CANVAS_H = 260
const NODE_R = 20

export default function LCABSTScene({ run, step }) {
  const { root, p, q } = run.input
  const tree = buildTree(root)
  const positions = computeLayout(tree, CANVAS_W, 60)
  const edges = buildEdges(tree)
  const nodes = collectNodes(tree)
  const currentValue = step.current === null || step.current === undefined ? null : root[step.current]
  const lcaValue = step.lca === null ? null : root[step.lca]
  const direction = step.phase === 'go-left' ? 'Both targets are smaller: left' : step.phase === 'go-right' ? 'Both targets are larger: right' : null

  return (
    <div className="lca-bst-scene">
      <div className="lca-bst-canvas" style={{ width: CANVAS_W, height: CANVAS_H }}>
        <svg width={CANVAS_W} height={CANVAS_H} style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
          {edges.map(({ fromId, toId }) => {
            const from = positions.get(fromId)
            const to = positions.get(toId)
            if (!from || !to) return null
            const onPath = step.visited.includes(fromId) && step.visited.includes(toId)
            return <line key={`${fromId}-${toId}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y}
              stroke={onPath ? '#0ea5e9' : 'var(--code-line, #94a3b8)'} strokeWidth={onPath ? 3 : 1.5} />
          })}
        </svg>
        {nodes.map(node => {
          const pos = positions.get(node.id)
          if (!pos) return null
          const isCurrent = step.current === node.id
          const isVisited = step.visited.includes(node.id) && !isCurrent
          const isP = node.val === p
          const isQ = node.val === q
          const isLca = step.lca === node.id
          const classes = ['lca-bst-node']
          if (isVisited) classes.push('is-visited')
          if (isCurrent) classes.push('is-current')
          if (isLca) classes.push('is-lca')
          return (
            <div key={node.id} className={classes.join(' ')} style={{ left: pos.x - NODE_R, top: pos.y - NODE_R }}>
              {node.val}
              {isP && <span className="lca-bst-tag is-p">p</span>}
              {isQ && <span className="lca-bst-tag is-q">q</span>}
              {isLca && <span className="lca-bst-tag is-lca">LCA</span>}
            </div>
          )
        })}
      </div>

      <div className="lca-bst-facts">
        <span>p = <strong>{p}</strong></span>
        <span>q = <strong>{q}</strong></span>
        <span>current = <strong>{currentValue ?? 'none'}</strong></span>
        {direction && <span className="lca-bst-direction">{direction}</span>}
        {lcaValue !== null && <span className="lca-bst-answer">Split point = {lcaValue}</span>}
      </div>

      <style>{`
        .lca-bst-scene{display:flex;flex-direction:column;gap:10px;max-width:100%}
        .lca-bst-canvas{position:relative;max-width:100%;overflow:hidden}
        .lca-bst-node{position:absolute;width:40px;height:40px;border-radius:50%;border:2px solid var(--border);background:var(--surface);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;box-sizing:border-box}
        .lca-bst-node.is-visited{background:#e0f2fe;border-color:#7dd3fc;color:#0f172a;}
        .lca-bst-node.is-current{background:#fef9c3;border-color:#ca8a04;box-shadow:0 0 0 3px #fde68a;color:#0f172a;}
        .lca-bst-node.is-lca{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
        .lca-bst-tag{position:absolute;top:-16px;font-size:10px;padding:0 4px;border-radius:3px;color:#fff;background:#64748b}
        .lca-bst-tag.is-p{left:-8px;background:#2563eb}
        .lca-bst-tag.is-q{right:-8px;background:#db2777}
        .lca-bst-tag.is-lca{top:auto;bottom:-16px;left:50%;transform:translateX(-50%);background:#16a34a;white-space:nowrap}
        .lca-bst-facts{display:flex;flex-wrap:wrap;gap:8px 14px;font-size:12px}
        .lca-bst-direction{color:#0369a1;font-weight:600}
        .lca-bst-answer{color:#15803d;font-weight:700}
      `}</style>
    </div>
  )
}
