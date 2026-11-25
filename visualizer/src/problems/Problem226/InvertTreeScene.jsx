// Unique scene for Problem 226: the tree drawn from the frame's snapshot. Nodes are placed in the current
// in-order, so a swapped child visibly moves to the other side. The recursion path and the swapped nodes
// are labelled in text as well as colour. It reads only the frame it is given.
const X_GAP = 40
const Y_GAP = 62

function layout(tree, root) {
  const position = new Map()
  let column = 0
  let deepest = 0
  const walk = (id, depth) => {
    if (id === null) return
    deepest = Math.max(deepest, depth)
    walk(tree[id].left, depth + 1)
    position.set(id, { x: column * X_GAP + 30, y: depth * Y_GAP + 30 })
    column++
    walk(tree[id].right, depth + 1)
  }
  walk(root, 0)
  return { position, width: Math.max(column, 1) * X_GAP + 60, height: (deepest + 1) * Y_GAP + 30 }
}

function levelOrder(tree, root) {
  if (root === null) return []
  const out = []
  const queue = [root]
  for (let head = 0; head < queue.length; head++) {
    const id = queue[head]
    if (id === null) { out.push('∅'); continue }
    out.push(tree[id].val)
    queue.push(tree[id].left, tree[id].right)
  }
  while (out.length > 0 && out[out.length - 1] === '∅') out.pop()
  return out
}

export default function InvertTreeScene({ run, step }) {
  const { position, width, height } = layout(step.tree, step.root)
  const current = step.node
  const path = step.path.map(id => step.tree[id].val)
  return <div className="it-scene">
    <p className="it-status" role="status">{step.message}</p>
    {step.root === null
      ? <p className="it-empty">The tree is empty.</p>
      : <svg className="it-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Binary tree being mirrored">
        {step.tree.map(node => [node.left, node.right].map((child, side) => child === null ? null
          : <line key={`${node.id}-${side}`} x1={position.get(node.id).x} y1={position.get(node.id).y}
            x2={position.get(child).x} y2={position.get(child).y} stroke="var(--border)" strokeWidth="2" />))}
        {step.tree.map(node => {
          const pos = position.get(node.id)
          if (!pos) return null
          const swapped = step.swapped.includes(node.id)
          const onPath = step.path.includes(node.id)
          const fill = node.id === current ? '#fbbf24' : swapped ? '#bfdbfe' : 'var(--surface)'
          return <g key={node.id}>
            <circle cx={pos.x} cy={pos.y} r="16" fill={fill} stroke={onPath ? '#0ea5e9' : '#64748b'} strokeWidth={onPath ? 3 : 1.5} strokeDasharray={onPath ? '0' : '3 2'} />
            <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">{node.val}</text>
          </g>
        })}
      </svg>}
    <div className="it-info">
      <span><b>Recursion path:</b> {path.length ? path.join(' → ') : 'none'}</span>
      <span><b>Swapped so far:</b> {step.swapped.length}</span>
      <span><b>Level order now:</b> [{levelOrder(step.tree, step.root).join(', ')}]</span>
      <span><b>Input:</b> [{run.input.map(val => val === null ? 'null' : val).join(', ')}]</span>
    </div>
    <style>{`
      .it-scene{display:flex;flex-direction:column;gap:10px}
      .it-status{margin:0;font-size:13px;font-weight:700}
      .it-svg{width:100%;max-height:320px;display:block}
      .it-empty{color:var(--text-muted);font-size:12px;margin:0}
      .it-info{display:flex;flex-direction:column;gap:4px;font-size:12px}
    `}</style>
  </div>
}
