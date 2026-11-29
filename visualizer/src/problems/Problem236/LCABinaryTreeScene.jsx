import { buildTree, computeLayout, collectNodes, buildEdges } from '../../components/treeUtils'

// Unique visual for Problem 236: a general binary tree with the recursive search shown as calls and returns.
// Each node shows what its recursive call returned, so the post-order combine step can be read off the tree.
const CANVAS_W = 520
const CANVAS_H = 260
const NODE_R = 20

export default function LCABinaryTreeScene({ run, step }) {
  const { root, p, q } = run.input
  const tree = buildTree(root)
  const positions = computeLayout(tree, CANVAS_W, 60)
  const edges = buildEdges(tree)
  const nodes = collectNodes(tree)
  const currentValue = step.current !== null && step.current < root.length ? root[step.current] : null
  const returnedValue = step.returned === null ? null : root[step.returned]
  const foundText = step.found.length === 0 ? 'none yet' : step.found.map(value => (value === p ? `p (${value})` : `q (${value})`)).join(', ')

  return (
    <div className="lca-tree-scene">
      <div className="lca-tree-canvas" style={{ width: CANVAS_W, height: CANVAS_H }}>
        <svg width={CANVAS_W} height={CANVAS_H} style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
          {edges.map(({ fromId, toId }) => {
            const from = positions.get(fromId)
            const to = positions.get(toId)
            if (!from || !to) return null
            return <line key={`${fromId}-${toId}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="var(--code-line, #94a3b8)" strokeWidth={1.5} />
          })}
        </svg>
        {nodes.map(node => {
          const pos = positions.get(node.id)
          if (!pos) return null
          const isCurrent = step.current === node.id
          const isFound = step.found.includes(node.val)
          const isLca = step.lca === node.id
          const classes = ['lca-tree-node']
          if (isFound) classes.push('is-found')
          if (isCurrent) classes.push('is-current')
          if (isLca) classes.push('is-lca')
          return (
            <div key={node.id} className={classes.join(' ')} style={{ left: pos.x - NODE_R, top: pos.y - NODE_R }}>
              {node.val}
              {node.val === p && <span className="lca-tree-tag is-p">p</span>}
              {node.val === q && <span className="lca-tree-tag is-q">q</span>}
              {isLca && <span className="lca-tree-tag is-lca">LCA</span>}
            </div>
          )
        })}
        {step.current !== null && step.current < root.length && root[step.current] === null && (
          <div className="lca-tree-empty" style={{ left: 8, top: 8 }}>empty position {step.current}</div>
        )}
      </div>

      <div className="lca-tree-facts">
        <span>current call: <strong>{step.current === null ? 'none' : currentValue ?? `empty position ${step.current}`}</strong></span>
        <span>left returned: <strong>{step.leftResult ?? '—'}</strong></span>
        <span>right returned: <strong>{step.rightResult ?? '—'}</strong></span>
        <span>this call returns: <strong>{returnedValue ?? 'null'}</strong></span>
        <span>targets found: <strong>{foundText}</strong></span>
      </div>

      <style>{`
        .lca-tree-scene{display:flex;flex-direction:column;gap:10px;max-width:100%}
        .lca-tree-canvas{position:relative;max-width:100%;overflow:hidden}
        .lca-tree-node{position:absolute;width:40px;height:40px;border-radius:50%;border:2px solid var(--border);background:var(--surface);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;box-sizing:border-box}
        .lca-tree-node.is-found{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
        .lca-tree-node.is-current{background:#fef9c3;border-color:#ca8a04;box-shadow:0 0 0 3px #fde68a;color:#0f172a;}
        .lca-tree-node.is-lca{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
        .lca-tree-tag{position:absolute;font-size:10px;padding:0 4px;border-radius:3px;color:#fff;background:#64748b}
        .lca-tree-tag.is-p{left:-8px;top:-16px;background:#2563eb}
        .lca-tree-tag.is-q{right:-8px;top:-16px;background:#db2777}
        .lca-tree-tag.is-lca{left:50%;bottom:-16px;transform:translateX(-50%);background:#16a34a;white-space:nowrap}
        .lca-tree-empty{position:absolute;font-size:11px;color:var(--text-muted)}
        .lca-tree-facts{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px}
      `}</style>
    </div>
  )
}
