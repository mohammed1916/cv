// Tree drawn with nodes placed by in-order position and depth. The node being visited, the joined
// pair, and the rising/falling chain lengths already computed are shown on the nodes.
const RADIUS = 18
const X_GAP = 46
const Y_GAP = 64

export default function BTLongestConsecutiveIIScene({ run, step }) {
  const tree = step.tree ?? run.input.nodes
  const root = step.root ?? run.input.root
  const known = step.known ?? {}
  const current = step.node
  const pair = step.pair ?? []

  // Assign in-order x positions and depth-based y positions.
  const pos = {}
  let column = 0
  const place = (id, depth) => {
    if (id === null || id === undefined) return
    place(tree[id].left, depth + 1)
    pos[id] = { x: column * X_GAP + RADIUS + 4, y: depth * Y_GAP + RADIUS + 4 }
    column += 1
    place(tree[id].right, depth + 1)
  }
  place(root, 0)
  const width = Math.max(column, 1) * X_GAP + RADIUS * 2 + 8
  const height = (maxDepth(tree, root) + 1) * Y_GAP + RADIUS * 2 + 8

  const edges = []
  Object.keys(pos).forEach(key => {
    const id = Number(key)
    for (const child of [tree[id].left, tree[id].right]) {
      if (child !== null) edges.push([id, child])
    }
  })

  return (
    <div className="bt549-scene">
      <div className="bt549-message">{step.message}</div>
      <div className="bt549-canvas" style={{ width, height }}>
        <svg width={width} height={height} role="img" aria-label="Binary tree with consecutive-path state">
          {edges.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} className="bt549-edge" />
          ))}
          {Object.keys(pos).map(key => {
            const id = Number(key)
            const node = tree[id]
            const isCurrent = id === current
            const isPair = pair.includes(id)
            const info = known[id]
            return (
              <g key={id} transform={`translate(${pos[id].x},${pos[id].y})`}>
                <circle r={RADIUS} className={`bt549-node${isCurrent ? ' bt549-node--current' : ''}${isPair ? ' bt549-node--pair' : ''}`} />
                <text textAnchor="middle" dy="5" className="bt549-value">{node.val}</text>
                {info && <text textAnchor="middle" y={RADIUS + 13} className="bt549-info">↑{info.inc} ↓{info.dec}</text>}
              </g>
            )
          })}
        </svg>
      </div>
      <div className="bt549-stats">
        <span>best <b>{step.best ?? 0}</b></span>
        {step.candidate !== undefined && <span>through node <b>{step.candidate}</b> nodes</span>}
        {step.phase === 'done' && <span className="bt549-final">result <b>{run.result}</b></span>}
      </div>
      <p className="bt549-legend">
        ↑ is the longest chain that starts at the node and rises by 1 per step going down; ↓ falls by 1 per step.
      </p>
      <style>{`
        .bt549-scene{display:flex;flex-direction:column;gap:10px}
        .bt549-message{font-size:12px;font-weight:600}
        .bt549-canvas{overflow:auto;max-width:100%;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
        .bt549-edge{stroke:var(--border);stroke-width:2}
        .bt549-node{fill:var(--surface2);stroke:#64748b;stroke-width:2}
        .bt549-node--current{fill:#fde68a;stroke:#b45309}
        .bt549-node--pair{fill:#bfdbfe;stroke:#1d4ed8}
        .bt549-value{font-size:13px;font-weight:700;fill:#111827}
        .bt549-info{font-size:11px;fill:#14532d;font-weight:600}
        .bt549-stats{display:flex;gap:12px;flex-wrap:wrap;font-size:12px}
        .bt549-stats b{font-variant-numeric:tabular-nums}
        .bt549-final{color:#15803d}
        .bt549-legend{margin:0;font-size:11px;color:var(--text-muted)}
      `}</style>
    </div>
  )
}

function maxDepth(tree, id, depth = 0) {
  if (id === null || id === undefined) return depth - 1
  return Math.max(maxDepth(tree, tree[id].left, depth + 1), maxDepth(tree, tree[id].right, depth + 1), depth)
}
