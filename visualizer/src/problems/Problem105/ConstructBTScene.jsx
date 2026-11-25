// Unique visual for Problem 105: the current preorder and inorder slices, the root split point, and the partial tree.
// It reads only the frame's snapshot, so seeking backward needs no history.
const W = 520
const H = 220
const R = 18

// Lays out a snapshot tree: in-order position gives x, depth gives y.
function layoutTree(root) {
  const nodes = []
  const walk = (node, depth) => {
    if (!node) return
    walk(node.left, depth + 1)
    nodes.push({ value: node.value, depth, left: !!node.left, right: !!node.right, index: nodes.length })
    walk(node.right, depth + 1)
  }
  walk(root, 0)
  return nodes
}

function Slice({ values, range, root, mid, label }) {
  return <div className="ct-slice">
    <span className="ct-label">{label}</span>
    <div className="ct-row">
      {values.map((value, index) => {
        const inSlice = range && index >= range[0] && index < range[1]
        const isRoot = root !== null && root !== undefined && value === root && inSlice && (mid === undefined || mid === null || index === range[0] || label === 'inorder')
        const isInorderRoot = label === 'inorder' && mid !== null && mid !== undefined && index === mid && inSlice
        const cls = ['ct-cell', inSlice ? 'ct-cell--in' : 'ct-cell--out', isRoot && label === 'preorder' ? 'ct-cell--root' : '', isInorderRoot ? 'ct-cell--root' : ''].join(' ')
        return <span key={index} className={cls}>{value}</span>
      })}
    </div>
  </div>
}

export default function ConstructBTScene({ step }) {
  const snap = step.snapshot
  const nodes = layoutTree(snap.tree)
  const stepX = W / (nodes.length + 1)
  const pos = new Map(nodes.map(node => [node.index, { x: (node.index + 1) * stepX, y: node.depth * 58 + 30 }]))
  const posByValue = new Map(nodes.map(node => [node.value, pos.get(node.index)]))
  const edges = snap.placed.filter(p => p.parent !== null).map(p => ({ from: posByValue.get(p.parent), to: posByValue.get(p.value) }))
    .filter(e => e.from && e.to)
  const placedValues = new Set(snap.placed.map(p => p.value))
  const current = step.root !== null && step.root !== undefined ? step.root : null

  return <div className="ct-scene">
    <p className="ct-note">Each slice is the part of both arrays that builds one subtree. The first preorder value is the root; its inorder position splits the rest.</p>
    <Slice label="preorder" values={snap.preorder} range={snap.preRange} root={current} mid={null} />
    <Slice label="inorder" values={snap.inorder} range={snap.inRange} root={current} mid={step.mid} />
    <section aria-label="Tree built so far">
      <h4>Tree built so far ({placedValues.size} of {snap.preorder.length} nodes)</h4>
      {nodes.length === 0 ? <p className="ct-empty">No node yet.</p> : <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Partial binary tree" className="ct-svg">
        {edges.map((edge, index) => <line key={index} x1={edge.from.x} y1={edge.from.y} x2={edge.to.x} y2={edge.to.y} stroke="var(--border)" strokeWidth="2" />)}
        {nodes.map(node => {
          const p = pos.get(node.index)
          const isCurrent = node.value === current
          return <g key={node.index} transform={`translate(${p.x},${p.y})`}>
            <circle r={R} fill={isCurrent ? '#ede9fe' : 'var(--surface)'} stroke={isCurrent ? '#7c3aed' : '#0ea5e9'} strokeWidth={isCurrent ? 4 : 2} />
            <text textAnchor="middle" dy="5" fontSize="13" fontWeight="700" fill="var(--text)">{node.value}</text>
          </g>
        })}
      </svg>}
    </section>
    <p className="ct-message">{step.message}</p>
    <style>{`
      .ct-scene{display:flex;flex-direction:column;gap:10px}
      .ct-scene h4{margin:0 0 6px;font-size:12px}
      .ct-note,.ct-empty{margin:0;font-size:12px;color:var(--text-muted)}
      .ct-label{display:block;font-size:11px;font-weight:700;color:var(--text-muted);margin-bottom:4px;font-family:monospace}
      .ct-row{display:flex;flex-wrap:wrap;gap:4px}
      .ct-cell{min-width:30px;padding:5px 7px;border-radius:5px;text-align:center;font-family:monospace;font-weight:700;font-size:13px;border:1px solid var(--border)}
      .ct-cell--in{background:#e0f2fe;border-color:#0ea5e9;color:#075985}
      .ct-cell--out{opacity:.45}
      .ct-cell--root{background:#fbbf24;border-color:#d97706;color:#111827}
      .ct-svg{width:100%;height:auto;max-height:240px}
      .ct-message{margin:0;padding:10px;border-radius:8px;background:#f5f3ff;color:#5b21b6;font-size:12px}
    `}</style>
  </div>
}
