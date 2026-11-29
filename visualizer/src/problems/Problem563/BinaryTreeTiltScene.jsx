import { useMemo } from 'react'
import { buildTree, computeLayout, buildEdges, collectNodes, TreeSVG } from '../../components/treeUtils'

const R = 20

// Unique scene for Problem 563: the tree with each completed node's subtree sum and tilt,
// plus the left/right sums of the node the recursion is currently finishing.
export default function BinaryTreeTiltScene({ run, step }) {
  const { positions, edges, nodes, width, height } = useMemo(() => {
    const root = buildTree(run.input)
    const positions = computeLayout(root, 480, 70)
    let maxY = 0
    positions.forEach(p => { maxY = Math.max(maxY, p.y) })
    return { positions, edges: buildEdges(root), nodes: collectNodes(root), width: 480, height: Math.max(120, maxY + 50) }
  }, [run.input])

  const current = step.node
  const onStack = new Set(step.stack)

  return <div className="tilt-scene">
    <div className="tilt-canvas" style={{ width: 480, height, maxWidth: '100%' }} role="img"
      aria-label={`Binary tree with total tilt ${step.total}`}>
      <TreeSVG edges={edges} positions={positions} canvasWidth={width} canvasHeight={height} />
      {nodes.map(node => {
        const p = positions.get(node.id)
        const done = step.sums[node.id] !== undefined
        const className = ['tilt-node',
          node.id === current ? 'tilt-node--current' : '',
          onStack.has(node.id) && node.id !== current ? 'tilt-node--stack' : '',
          done ? 'tilt-node--done' : ''].join(' ')
        return <div key={node.id} className={className} style={{ left: p.x - R, top: p.y - R, width: R * 2, height: R * 2 }}>
          <span>{node.val}</span>
          {done && <small>sum {step.sums[node.id]}{step.tilts[node.id] !== undefined ? ` · tilt ${step.tilts[node.id]}` : ''}</small>}
        </div>
      })}
    </div>
    <div className="tilt-readout">
      <div><b>Left sum</b><code>{step.leftSum ?? '—'}</code></div>
      <div><b>Right sum</b><code>{step.rightSum ?? '—'}</code></div>
      <div><b>Node tilt</b><code>{step.tilt ?? '—'}</code></div>
      <div><b>Total tilt</b><code>{step.total}</code></div>
    </div>
    <p className="tilt-stack">Recursion stack: {step.stack.length ? step.stack.map(i => run.input[i]).join(' → ') : 'empty'}</p>
    <style>{`
      .tilt-scene{display:flex;flex-direction:column;gap:10px;padding:8px}
      .tilt-canvas{position:relative;margin:0 auto}
      .tilt-node{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:50%;border:2px solid #a78bfa;background:var(--surface2,#fff);font-size:12px;font-weight:700;box-sizing:border-box;overflow:visible}
      .tilt-node small{position:absolute;top:100%;white-space:nowrap;font-size:10px;font-weight:600;color:#6d28d9;margin-top:2px}
      .tilt-node--stack{border-style:dashed}
      .tilt-node--done{background:#ede9fe;color:#0f172a;}
      .tilt-node--current{background:#fbbf24;border-color:#b45309;box-shadow:0 0 0 4px rgba(251,191,36,.35);color:#0f172a;}
      .tilt-readout{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;font-size:12px;text-align:center}
      .tilt-readout div{border:1px solid var(--border,#ddd);border-radius:6px;padding:6px}
      .tilt-readout code{display:block;font-size:15px;font-weight:700}
      .tilt-stack{margin:0;font-size:12px;color:var(--text-muted,#555)}
    `}</style>
  </div>
}
