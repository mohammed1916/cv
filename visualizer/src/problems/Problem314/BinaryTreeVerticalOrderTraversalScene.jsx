// Unique scene for Problem 314: the tree placed by column (x) and depth (y), with the BFS queue and the columns as they fill.
// It reads only the frame and the laid-out nodes, so seeking backward needs no history.
export default function BinaryTreeVerticalOrderTraversalScene({ run, step }) {
  const nodes = run.nodes
  const placed = nodes.filter(node => node.col !== null)
  const cols = placed.map(node => node.col)
  const minCol = cols.length ? Math.min(...cols) : 0
  const maxCol = cols.length ? Math.max(...cols) : 0
  const maxDepth = placed.length ? Math.max(...placed.map(node => node.depth)) : 0
  const x = col => 30 + (col - minCol) * 44
  const y = depth => 26 + depth * 46
  const width = Math.max(60, (maxCol - minCol) * 44 + 60)
  const height = 26 + maxDepth * 46 + 30
  const visited = new Set(step.visited)
  const queued = new Set(step.queue.map(entry => entry.id))
  const columnKeys = Object.keys(step.columns).map(Number).sort((a, b) => a - b)
  return <div className="bt-scene">
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Binary tree placed by column and depth">
      {placed.map(node => node.children.map(child => child === null ? null : (
        <line key={`${node.id}-${child}`} x1={x(node.col)} y1={y(node.depth)} x2={x(nodes[child].col)} y2={y(nodes[child].depth)} stroke="#94a3b8" strokeWidth="1.5" />
      )))}
      {placed.map(node => {
        const current = step.current === node.id
        const fill = current ? '#fbbf24' : visited.has(node.id) ? '#bbf7d0' : queued.has(node.id) ? '#bfdbfe' : '#f1f5f9'
        return <g key={node.id}>
          <circle cx={x(node.col)} cy={y(node.depth)} r="15" fill={fill} stroke="#334155" />
          <text x={x(node.col)} y={y(node.depth) + 4} textAnchor="middle" fontSize="12" fill="#0f172a">{node.val}</text>
        </g>
      })}
      {placed.length > 0 && Array.from({ length: maxCol - minCol + 1 }, (_, i) => (
        <text key={i} x={x(minCol + i)} y={height - 4} textAnchor="middle" fontSize="10" fill="#64748b">{minCol + i}</text>
      ))}
    </svg>
    <section aria-label="Vertical columns">
      <h4>Columns so far</h4>
      <div className="bt-columns">
        {columnKeys.length === 0 ? <span className="bt-empty">none yet</span>
          : columnKeys.map(col => <span key={col} className="bt-column"><b>{col}</b> [{step.columns[col].join(', ')}]</span>)}
      </div>
    </section>
    <section aria-label="BFS queue">
      <h4>Queue (value @ column)</h4>
      <div className="bt-columns">
        {step.queue.length === 0 ? <span className="bt-empty">empty</span>
          : step.queue.map((entry, index) => <span key={`${entry.id}-${index}`} className="bt-queued">{entry.val} @ {entry.col}</span>)}
      </div>
    </section>
    <p className="bt-key">Amber: node being visited · Green: already placed in its column · Blue: waiting in the queue</p>
    <style>{`
      .bt-scene{display:flex;flex-direction:column;gap:10px}
      .bt-scene svg{width:100%;max-width:420px;height:auto;align-self:center}
      .bt-scene h4{margin:0 0 6px;font-size:12px}
      .bt-columns{display:flex;flex-wrap:wrap;gap:6px;font-size:12px}
      .bt-column,.bt-queued{padding:4px 8px;border:1px solid var(--border);border-radius:4px;background:var(--surface)}
      .bt-queued{background:#dbeafe;color:#0f172a;}
      .bt-empty{color:var(--text-muted);font-size:12px}
      .bt-key{margin:0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
