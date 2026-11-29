// Unique scene for Problem 323: the graph laid out on a circle, each visited node coloured by the
// component that reached it, the active node ringed, and the DFS stack shown as chips.
const PALETTE = ['#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#ef4444']

export default function ConnectedComponentsScene({ run, step }) {
  const n = step.n
  const size = 260
  const radius = 100
  const center = size / 2
  const position = index => {
    const angle = (2 * Math.PI * index) / n - Math.PI / 2
    return { x: center + radius * Math.cos(angle), y: center + radius * Math.sin(angle) }
  }
  return <div className="ccc-scene">
    <svg className="ccc-svg" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Graph with ${n} nodes, ${step.components} component${step.components === 1 ? '' : 's'} found so far`}>
      {step.edges.map(([u, v], index) => {
        const a = position(u)
        const b = position(v)
        return <line key={`e-${index}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--border, #94a3b8)" strokeWidth="2" />
      })}
      {Array.from({ length: n }, (_, node) => {
        const p = position(node)
        const component = step.componentOf[node]
        const fill = component ? PALETTE[(component - 1) % PALETTE.length] : 'rgba(148,163,184,.25)'
        const active = step.activeNode === node
        return <g key={`n-${node}`}>
          {active && <circle cx={p.x} cy={p.y} r="19" fill="none" stroke="#111827" strokeWidth="3" strokeDasharray="4 3" />}
          <circle cx={p.x} cy={p.y} r="14" fill={fill} stroke="var(--surface, #fff)" strokeWidth="2" />
          <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={component ? '#0b1120' : 'var(--text, #111827)'}>{node}</text>
        </g>
      })}
    </svg>
    <div className="ccc-legend" aria-label="Component labels">
      {step.components === 0 ? <span className="ccc-empty">no component yet</span>
        : Array.from({ length: step.components }, (_, index) => <span key={index} className="ccc-chip" style={{ borderColor: PALETTE[index % PALETTE.length] }}>
          component {index + 1}: {step.componentOf.map((c, node) => (c === index + 1 ? node : null)).filter(node => node !== null).join(', ') || '—'}
        </span>)}
    </div>
    <div className="ccc-stack" aria-label="DFS stack">
      <span className="ccc-label">DFS stack (top last)</span>
      {step.stack.length === 0 ? <span className="ccc-empty">empty</span>
        : step.stack.map((node, index) => <span key={`${index}-${node}`} className="ccc-chip">{node}</span>)}
    </div>
    <p className="ccc-count">Components counted: <b>{step.components}</b> of {run.result}</p>
    <style>{`
      .ccc-scene{display:flex;flex-direction:column;gap:10px;font-size:12px}
      .ccc-svg{width:100%;max-width:280px;height:auto;align-self:center}
      .ccc-legend,.ccc-stack{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .ccc-label{color:var(--text-muted);font-weight:600;margin-right:4px}
      .ccc-chip{padding:3px 8px;border:1px solid var(--border);border-radius:4px;font:600 12px monospace;background:rgba(148,163,184,.1)}
      .ccc-empty{color:var(--text-muted);font-style:italic}
      .ccc-count{margin:0}
      .ccc-scene{min-width:0;max-width:100%}
      .ccc-chip{max-width:100%;overflow-wrap:anywhere}
      @media (max-width:420px){
        .ccc-scene{gap:8px;font-size:12px}
        .ccc-svg{max-width:100%}
        .ccc-legend,.ccc-stack{gap:4px}
        .ccc-chip{padding:2px 6px}
      }
    `}</style>
  </div>
}
