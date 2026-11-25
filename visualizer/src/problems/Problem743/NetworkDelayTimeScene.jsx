// Unique scene for Problem 743: the weighted graph on a ring, with the edge being checked,
// the settled set, tentative distances and the heap contents. It reads only the frame it is given.
export default function NetworkDelayTimeScene({ run, step }) {
  const { n, k, times } = run.input
  const point = node => {
    const angle = ((node - 1) / n) * 2 * Math.PI - Math.PI / 2
    return { x: 160 + 88 * Math.cos(angle), y: 120 + 88 * Math.sin(angle) }
  }
  const show = value => (value === null ? '∞' : value)
  const settled = new Set(step.settled)
  return <div className="nd-scene">
    <svg viewBox="0 0 320 260" role="img" aria-label="Weighted graph with current distances">
      <defs>
        <marker id="nd-arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" fill="#94a3b8" /></marker>
        <marker id="nd-arrow-hot" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" fill="#0284c7" /></marker>
      </defs>
      {times.map(([u, v, w], index) => {
        const a = point(u)
        const b = point(v)
        const hot = step.edge !== null && step.edge[0] === u && step.edge[1] === v
        return <g key={index}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={hot ? 'nd-edge nd-edge--hot' : 'nd-edge'} markerEnd={hot ? 'url(#nd-arrow-hot)' : 'url(#nd-arrow)'} />
          <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 5} className="nd-weight">{w}</text>
        </g>
      })}
      {Array.from({ length: n }, (_, i) => i + 1).map(node => {
        const p = point(node)
        const current = step.node === node
        const done = settled.has(node)
        return <g key={node}>
          <circle cx={p.x} cy={p.y} r={20} className={`nd-node${current ? ' nd-node--current' : done ? ' nd-node--done' : ''}`} />
          <text x={p.x} y={p.y + 5} className="nd-node-label">{node}{node === k ? ' (src)' : ''}</text>
          <text x={p.x} y={p.y + 34} className="nd-dist">d = {show(step.dist[node - 1])}</text>
        </g>
      })}
    </svg>
    <div className="nd-row">
      <span className="nd-label">Heap (smallest first)</span>
      <div className="nd-chips">{step.heap.length === 0 ? <span className="nd-empty">empty</span>
        : step.heap.map(([d, u], index) => <span key={index} className="nd-chip">({d}, {u})</span>)}</div>
    </div>
    <div className="nd-row">
      <span className="nd-label">Settled nodes</span>
      <div className="nd-chips">{step.settled.length === 0 ? <span className="nd-empty">none yet</span>
        : step.settled.map(node => <span key={node} className="nd-chip nd-chip--done">{node}</span>)}</div>
    </div>
    <div className="nd-row">
      <span className="nd-label">Distance from {k}</span>
      <div className="nd-chips">{step.dist.map((value, index) => <span key={index} className="nd-chip">{index + 1}: {show(value)}</span>)}</div>
    </div>
    <style>{`
      .nd-scene{display:flex;flex-direction:column;gap:10px}
      .nd-edge{stroke:#94a3b8;stroke-width:2}
      .nd-edge--hot{stroke:#0284c7;stroke-width:3}
      .nd-weight{font-size:11px;font-weight:700;text-anchor:middle;fill:var(--text-muted)}
      .nd-node{fill:var(--surface2);stroke:var(--border);stroke-width:2}
      .nd-node--done{fill:#86efac;stroke:#22c55e}
      .nd-node--current{fill:#7dd3fc;stroke:#0284c7;stroke-width:3}
      .nd-node-label{font-size:12px;font-weight:700;text-anchor:middle;fill:#111827}
      .nd-dist{font-size:10px;font-weight:600;text-anchor:middle;fill:var(--text-muted)}
      .nd-row{display:flex;flex-direction:column;gap:4px}
      .nd-label{font-size:11px;font-weight:700}
      .nd-chips{display:flex;flex-wrap:wrap;gap:4px;min-height:24px;padding:4px;border-radius:4px;background:var(--surface)}
      .nd-chip{padding:3px 7px;border:1px solid var(--border);border-radius:4px;font-size:11px;font-family:monospace;background:#fff;color:#111827}
      .nd-chip--done{background:#dcfce7;border-color:#22c55e}
      .nd-empty{font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
