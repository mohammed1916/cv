// Unique scene for Problem 261: the graph drawn on a ring, accepted edges, the current edge,
// a cycle edge when found, and the union-find parent array. It reads only the frame it is given.
const keyOf = ([a, b]) => `${a}-${b}`

export default function GraphValidTreeScene({ run, step }) {
  const [n, edges] = run.input
  const radius = n > 1 ? 105 : 0
  const point = node => {
    const angle = (2 * Math.PI * node) / n - Math.PI / 2
    return [150 + radius * Math.cos(angle), 150 + radius * Math.sin(angle)]
  }
  const acceptedKeys = new Set(step.accepted.map(keyOf))
  const currentKey = step.edge ? keyOf(step.edge) : null
  const edgeClass = edge => {
    const key = keyOf(edge)
    if (key === currentKey) return step.phase === 'cycle' ? 'gv-edge--cycle' : 'gv-edge--current'
    if (acceptedKeys.has(key)) return 'gv-edge--accepted'
    return 'gv-edge--todo'
  }
  const verdict = step.output === null ? null : step.output ? 'Valid tree' : 'Not a tree'

  return <div className="gv-scene">
    <svg viewBox="0 0 300 300" role="img" aria-label={`Graph with ${n} nodes`} className="gv-graph">
      {edges.map((edge, index) => {
        const [x1, y1] = point(edge[0])
        const [x2, y2] = point(edge[1])
        return <line key={`${index}-${keyOf(edge)}`} x1={x1} y1={y1} x2={x2} y2={y2} className={edgeClass(edge)} />
      })}
      {Array.from({ length: n }, (_, node) => {
        const [x, y] = point(node)
        const onEdge = step.edge && (step.edge[0] === node || step.edge[1] === node)
        return <g key={node}>
          <circle cx={x} cy={y} r={14} className={`gv-node${onEdge ? ' gv-node--active' : ''}`} />
          <text x={x} y={y + 4} textAnchor="middle" className="gv-label">{node}</text>
        </g>
      })}
    </svg>
    <div className="gv-readout">
      <p>Components: <b>{step.components}</b> · accepted edges: <b>{step.accepted.length}</b> of {edges.length}</p>
      {step.parent.length > 0 && <p className="gv-parents">parent: [{step.parent.join(', ')}]</p>}
      {step.roots && <p>roots of current edge: {step.roots[0]} and {step.roots[1]}</p>}
      {verdict && <p className={`gv-verdict${step.output ? ' gv-verdict--yes' : ' gv-verdict--no'}`}>{verdict}</p>}
    </div>
    <style>{`
      .gv-scene{display:flex;flex-direction:column;gap:10px;align-items:center}
      .gv-scene{max-width:100%;min-width:0}
      .gv-graph{display:block;width:100%;max-width:300px;height:auto}
      .gv-readout{overflow-wrap:anywhere}
      @media (max-width:420px){
        .gv-scene{gap:8px}
        .gv-readout{font-size:11px}
        .gv-label{font-size:11px}
      }
      .gv-edge--todo{stroke:var(--border,#d1d5db);stroke-width:2;opacity:.6}
      .gv-edge--accepted{stroke:#22c55e;stroke-width:3}
      .gv-edge--current{stroke:#f59e0b;stroke-width:4}
      .gv-edge--cycle{stroke:#ef4444;stroke-width:4;stroke-dasharray:6 4}
      .gv-node{fill:#f3f4f6;stroke:#6b7280;stroke-width:1.5}
      .gv-node--active{fill:#fef3c7;stroke:#f59e0b}
      .gv-label{font-size:12px;fill:#111827;font-weight:700}
      .gv-readout{font-size:12px;width:100%}
      .gv-readout p{margin:4px 0}
      .gv-parents{font-family:monospace}
      .gv-verdict{font-weight:700}
      .gv-verdict--yes{color:#15803d}
      .gv-verdict--no{color:#b91c1c}
    `}</style>
  </div>
}
