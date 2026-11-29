// Unique scene for Problem 513: the binary tree drawn by level, with the BFS queue and
// the current level's leftmost node. Each node state is labelled in text as well as colour.
export default function BottomLeftTreeScene({ run, step }) {
  const { nodes } = run.tree
  const byId = new Map(nodes.map(node => [node.id, node]))
  const maxDepth = Math.max(0, ...nodes.map(node => node.depth))
  const width = 500
  const height = 60 + maxDepth * 70
  const position = node => ({ x: 30 + node.x * (width - 60), y: 30 + node.depth * 70 })
  const queueSet = new Set(step.queue)
  const processedSet = new Set(step.processed)
  const leftmostId = step.levelIds[0]
  const stateOf = id => {
    if (step.phase === 'done' && id === leftmostId) return 'answer'
    if (id === step.current) return 'current'
    if (id === leftmostId) return 'leftmost'
    if (queueSet.has(id)) return 'queued'
    if (processedSet.has(id)) return 'processed'
    return 'idle'
  }
  const stateLabel = { answer: 'answer', current: 'dequeued now', leftmost: 'leftmost of level', queued: 'in queue', processed: 'done', idle: 'not reached' }
  return <div className="bl-scene">
    <section aria-label="Binary tree by level">
      <h4>Tree (depth {maxDepth} max)</h4>
      <svg className="bl-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Binary tree with node states">
        {nodes.map(node => {
          const from = position(node)
          return [node.leftId, node.rightId].filter(id => id !== null).map(childId => {
            const to = position(byId.get(childId))
            return <line key={`e-${node.id}-${childId}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="bl-edge" />
          })
        })}
        {nodes.map(node => {
          const { x, y } = position(node)
          const state = stateOf(node.id)
          return <g key={node.id} className={`bl-node bl-node--${state}`}>
            <circle cx={x} cy={y} r={20} />
            <text x={x} y={y} dy="0.35em" textAnchor="middle">{node.val}</text>
          </g>
        })}
      </svg>
    </section>
    <section aria-label="Queue">
      <h4>Queue (front first): {step.queue.length === 0 ? 'empty' : ''}</h4>
      <div className="bl-queue">
        {step.queue.map((id, index) => <span key={`${index}-${id}`} className="bl-chip">{byId.get(id).val}</span>)}
      </div>
    </section>
    <section aria-label="Level result">
      <h4>Leftmost so far: {step.leftmost ?? '—'}{step.depth !== undefined && step.leftmost !== null ? ` (level ${step.depth})` : ''}</h4>
      <ul className="bl-legend">
        {Object.entries(stateLabel).map(([key, label]) => <li key={key} className={`bl-key bl-key--${key}`}>{label}</li>)}
      </ul>
    </section>
    <style>{`
      .bl-scene{display:flex;flex-direction:column;gap:12px}
      .bl-scene h4{margin:0 0 6px;font-size:12px}
      .bl-svg{width:100%;max-height:360px;border:1px solid var(--border);border-radius:6px}
      .bl-edge{stroke:var(--border);stroke-width:2}
      .bl-node circle{fill:var(--surface2);stroke:var(--border);stroke-width:2}
      .bl-node text{font-family:monospace;font-size:13px;font-weight:600;fill:var(--text)}
      .bl-node--queued circle{fill:#d1fae5;stroke:#10b981}
      .bl-node--processed circle{fill:#e5e7eb;stroke:#9ca3af}
      .bl-node--leftmost circle{fill:#fef3c7;stroke:#f59e0b;stroke-width:3}
      .bl-node--current circle{fill:#dbeafe;stroke:#0284c7;stroke-width:3}
      .bl-node--answer circle{fill:#cffafe;stroke:#06b6d4;stroke-width:3}
      .bl-queue{display:flex;gap:6px;flex-wrap:wrap;min-height:28px}
      .bl-chip{padding:4px 8px;border:1px solid #10b981;border-radius:4px;background:#d1fae5;font-family:monospace;font-size:12px;color:#0f172a;}
      .bl-legend{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:0;margin:0;font-size:11px}
      .bl-key{padding:2px 6px;border-radius:4px;border:1px solid var(--border)}
      .bl-key--leftmost{background:#fef3c7;color:#0f172a;}
      .bl-key--current{background:#dbeafe;color:#0f172a;}
      .bl-key--queued{background:#d1fae5;color:#0f172a;}
      .bl-key--processed{background:#e5e7eb;color:#0f172a;}
      .bl-key--answer{background:#cffafe;color:#0f172a;}
    `}</style>
  </div>
}
