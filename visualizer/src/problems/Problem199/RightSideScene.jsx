// Unique scene for Problem 199: the tree drawn by level, the BFS queue, the current
// level, and the rightmost node of each level that becomes part of the view.
const WIDTH = 520
const ROW = 64

export default function RightSideScene({ run, step }) {
  const byId = new Map(run.nodes.map(node => [node.id, node]))
  const count = run.nodes.length
  const depth = run.nodes.reduce((max, node) => Math.max(max, node.depth), 0)
  const height = (depth + 1) * ROW + 20
  const pos = node => ({ x: ((node.order + 1) / (count + 1)) * WIDTH, y: node.depth * ROW + 30 })
  const levelSet = new Set(step.levelIds)
  const rightSet = new Set(step.rightmostIds)
  const queueSet = new Set(step.queueIds)

  return <div className="rsv2-scene">
    <section aria-label="Tree by level">
      <h4>Tree by level</h4>
      {run.nodes.length === 0 ? <p className="rsv2-empty">Empty tree: no nodes.</p> : (
        <div className="rsv2-canvas" style={{ width: WIDTH, maxWidth: '100%', height }}>
          <svg width={WIDTH} height={height} viewBox={`0 0 ${WIDTH} ${height}`} style={{ maxWidth: '100%', height: 'auto' }} aria-hidden="true">
            {run.nodes.flatMap(node => [node.left, node.right].filter(id => id !== null).map(id => {
              const child = byId.get(id)
              const a = pos(node)
              const b = pos(child)
              return <line key={`${node.id}-${id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--code-line, #94a3b8)" strokeWidth={1.5} />
            }))}
            {run.nodes.map(node => {
              const p = pos(node)
              const active = step.activeId === node.id
              const rightmost = rightSet.has(node.id)
              const inLevel = levelSet.has(node.id) && !active
              const fill = active ? '#f59e0b' : rightmost ? '#22c55e' : inLevel ? '#dbeafe' : '#f3f4f6'
              return <g key={node.id}>
                <circle cx={p.x} cy={p.y} r={18} fill={fill} stroke={rightmost ? '#15803d' : '#64748b'} strokeWidth={rightmost ? 3 : 1} />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="#111827">{node.val}</text>
              </g>
            })}
          </svg>
        </div>
      )}
      <p className="rsv2-legend">Amber: dequeued now. Green: rightmost of its level (in the view). Blue: current level.</p>
    </section>
    <section aria-label="Queue">
      <h4>Queue (front on the left)</h4>
      <div className="rsv2-row">
        {step.queueIds.length === 0 ? <span className="rsv2-empty">empty</span>
          : step.queueIds.map((id, index) => <span key={`${index}-${id}`} className={`rsv2-cell${queueSet.has(id) ? ' rsv2-cell--queued' : ''}`}>{byId.get(id)?.val}</span>)}
      </div>
    </section>
    <section aria-label="Right side view so far">
      <h4>View so far</h4>
      <div className="rsv2-row">
        {step.result.length === 0 ? <span className="rsv2-empty">[]</span>
          : step.result.map((value, index) => <span key={index} className="rsv2-cell rsv2-cell--view">{value}</span>)}
      </div>
    </section>
    <style>{`
      .rsv2-scene{display:flex;flex-direction:column;gap:12px}
      .rsv2-scene h4{margin:0 0 6px;font-size:12px}
      .rsv2-canvas{position:relative;margin:0 auto}
      .rsv2-row{display:flex;gap:6px;flex-wrap:wrap;min-height:32px;padding:6px;border-radius:4px;background:var(--surface)}
      .rsv2-cell{padding:4px 9px;border:1px solid var(--border);border-radius:4px;font-weight:700}
      .rsv2-cell--queued{background:#dbeafe;border-color:#60a5fa;color:#0f172a;}
      .rsv2-cell--view{background:#dcfce7;border-color:#22c55e;color:#166534}
      .rsv2-empty{color:var(--text-muted);font-size:12px}
      .rsv2-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
