// Unique scene for Problem 508: the binary tree with each node's finished subtree sum, the
// frequency table and the current node. It reads only the frame it is given, so seeking backward needs no history.

const WIDTH = 760
const ROW = 84

// Positions come from the tree itself: x follows in-order position, y follows depth.
function layout(root) {
  const nodes = []
  let slot = 0
  let maxDepth = 0
  function walk(node, depth) {
    if (!node) return
    maxDepth = Math.max(maxDepth, depth)
    walk(node.left, depth + 1)
    nodes.push({ node, depth, slot })
    slot += 1
    walk(node.right, depth + 1)
  }
  walk(root, 0)
  const total = Math.max(slot, 1)
  const positions = new Map()
  for (const entry of nodes) {
    positions.set(entry.node.id, { x: ((entry.slot + 1) * WIDTH) / (total + 1), y: 36 + entry.depth * ROW, parent: null })
  }
  const edges = []
  for (const entry of nodes) {
    for (const child of [entry.node.left, entry.node.right]) {
      if (child) edges.push([entry.node.id, child.id])
    }
  }
  return { positions, edges, height: 36 + (maxDepth + 1) * ROW }
}

export default function MostFrequentSubtreeSumScene({ run, step }) {
  const { positions, edges, height } = layout(run.tree)
  const byId = new Map()
  const walkNodes = node => { if (!node) return; byId.set(node.id, node); walkNodes(node.left); walkNodes(node.right) }
  walkNodes(run.tree)
  const best = step.best
  return <div className="mfs-scene">
    <section aria-label="Binary tree">
      <h4>Tree (each node shows its finished subtree sum)</h4>
      <svg className="mfs-svg" viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label="Binary tree with subtree sums">
        {edges.map(([from, to]) => {
          const a = positions.get(from)
          const b = positions.get(to)
          return <line key={`${from}-${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border)" strokeWidth="2" />
        })}
        {[...byId.values()].map(node => {
          const pos = positions.get(node.id)
          const isCurrent = step.nodeId === node.id
          const hasSum = step.sums[node.id] !== undefined
          const fill = isCurrent ? '#dbeafe' : hasSum ? '#d1fae5' : 'var(--surface2)'
          const stroke = isCurrent ? '#0284c7' : hasSum ? '#10b981' : 'var(--border)'
          return <g key={node.id}>
            <circle cx={pos.x} cy={pos.y} r={isCurrent ? 26 : 22} fill={fill} stroke={stroke} strokeWidth="2" />
            <text x={pos.x} y={pos.y} textAnchor="middle" dy="0.35em" fontFamily="monospace" fontSize="13" fontWeight="700" fill="#111827">{node.val}</text>
            {hasSum && <text x={pos.x} y={pos.y + 38} textAnchor="middle" fontFamily="monospace" fontSize="12" fill="#047857">Σ {step.sums[node.id]}</text>}
          </g>
        })}
      </svg>
    </section>
    <section aria-label="Sum frequencies">
      <h4>Subtree sum frequencies</h4>
      <div className="mfs-table">
        {step.counts.length === 0 ? <span className="mfs-empty">no sums counted yet</span>
          : step.counts.map(({ sum, count }) => <div key={sum}
            className={`mfs-entry${best !== null && count === best ? ' mfs-entry--best' : ''}${step.total === sum ? ' mfs-entry--latest' : ''}`}>
            <strong>{sum}</strong><span>count {count}</span>
          </div>)}
      </div>
    </section>
    <div className="mfs-card">
      <span className="mfs-label">Result</span>
      <strong className="mfs-result">{step.result ? `[${step.result.join(', ')}]` : 'computing...'}</strong>
    </div>
    <p className="mfs-note">Visual limit: up to 31 nodes. The solver itself has no such cap.</p>
    <style>{`
      .mfs-scene{display:flex;flex-direction:column;gap:12px}
      .mfs-scene h4{margin:0 0 6px;font-size:12px}
      .mfs-svg{width:100%;height:auto;max-height:420px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .mfs-table{display:flex;gap:8px;flex-wrap:wrap;min-height:40px}
      .mfs-entry{display:flex;flex-direction:column;align-items:center;min-width:90px;padding:6px 8px;border:1px solid #10b981;border-radius:6px;background:#dcfce7;font-size:12px;color:#0f172a;}
      .mfs-entry--latest{border:2px solid #0284c7}
      .mfs-entry--best{background:#fef3c7;border-color:#f59e0b;font-weight:700;color:#0f172a;}
      .mfs-empty{font-size:12px;color:var(--text-muted)}
      .mfs-card{padding:12px;border:2px solid #0284c7;border-radius:6px;background:var(--surface2);text-align:center;display:flex;flex-direction:column;gap:6px}
      .mfs-label{font-size:11px;font-weight:600;color:var(--text-muted)}
      .mfs-result{font-family:monospace;font-size:16px}
      .mfs-note{margin:0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
