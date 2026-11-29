// Unique scene for Problem 399: the equation graph on a fixed circle, the query endpoints,
// the DFS path and visited set, and the running product. Reads only the frame it is given.
export default function EvaluateDivisionScene({ run, step }) {
  const nodes = step.nodes
  const cx = 170
  const cy = 130
  const radius = nodes.length <= 1 ? 0 : Math.min(105, 40 + nodes.length * 8)
  const pos = Object.fromEntries(nodes.map((name, index) => {
    const angle = (index / Math.max(1, nodes.length)) * Math.PI * 2 - Math.PI / 2
    return [name, { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) }]
  }))
  const seen = new Set()
  const edges = []
  for (const from of nodes) {
    for (const [to, weight] of step.graph[from] ?? []) {
      const key = [from, to].sort().join('|')
      if (seen.has(key)) continue
      seen.add(key)
      edges.push({ key, from, to, weight })
    }
  }
  const pathPairs = new Set()
  for (let i = 0; i < step.stack.length - 1; i++) pathPairs.add([step.stack[i], step.stack[i + 1]].sort().join('|'))
  const activeKey = step.edge ? [step.edge.from, step.edge.to].sort().join('|') : null
  const numerator = step.query?.num
  const denominator = step.query?.den
  const nodeClass = name => {
    if (name === numerator) return 'de-node de-node--num'
    if (name === denominator) return 'de-node de-node--den'
    if (step.stack.includes(name)) return 'de-node de-node--path'
    if (step.visited.includes(name)) return 'de-node de-node--visited'
    return 'de-node'
  }
  return <div className="de-scene">
    <svg viewBox="0 0 340 260" role="img" aria-label="Equation graph">
      {edges.map(edge => {
        const a = pos[edge.from]
        const b = pos[edge.to]
        const cls = ['de-edge', edge.key === activeKey ? 'de-edge--active' : '', pathPairs.has(edge.key) ? 'de-edge--path' : ''].join(' ')
        return <g key={edge.key}>
          <line className={cls} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
          <text className="de-label" x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 4} textAnchor="middle">{Number(edge.weight).toFixed(2)}</text>
        </g>
      })}
      {nodes.map(name => <g key={name}>
        <circle className={nodeClass(name)} cx={pos[name].x} cy={pos[name].y} r="16" />
        <text className="de-name" x={pos[name].x} y={pos[name].y + 4} textAnchor="middle">{name}</text>
      </g>)}
    </svg>
    <div className="de-legend">
      <span><i className="de-swatch de-swatch--num" />numerator</span>
      <span><i className="de-swatch de-swatch--den" />denominator</span>
      <span><i className="de-swatch de-swatch--path" />path</span>
      <span><i className="de-swatch de-swatch--visited" />visited</span>
    </div>
    <div className="de-state">
      <span>query: <b>{step.query ? `${numerator} / ${denominator}` : 'none'}</b></span>
      <span>running product: <b>{step.acc === null ? '—' : Math.round(step.acc * 1e6) / 1e6}</b></span>
      <span>results: <b>[{step.results.map(value => (value === -1 ? '-1' : Math.round(value * 1e6) / 1e6)).join(', ')}]</b></span>
    </div>
    <style>{`
      .de-scene{display:flex;flex-direction:column;gap:10px}
      .de-scene svg{width:100%;max-width:360px;height:auto;align-self:center}
      .de-edge{stroke:#94a3b8;stroke-width:2}
      .de-edge--path{stroke:#0ea5e9;stroke-width:3}
      .de-edge--active{stroke:#f59e0b;stroke-width:4;stroke-dasharray:6 4}
      .de-label{font-size:10px;fill:var(--text-muted)}
      .de-node{fill:var(--surface);stroke:#64748b;stroke-width:2}
      .de-node--visited{fill:#e2e8f0}
      .de-node--path{fill:#bae6fd;stroke:#0284c7}
      .de-node--num{fill:#fde68a;stroke:#d97706}
      .de-node--den{fill:#c4b5fd;stroke:#7c3aed}
      .de-name{font-size:11px;font-weight:700;fill:#0f172a;pointer-events:none}
      .de-legend{display:flex;gap:10px;flex-wrap:wrap;font-size:12px}
      .de-swatch{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:middle}
      .de-swatch--num{background:var(--tint-amber-bg);color:var(--tint-amber-ink);}.de-swatch--den{background:var(--tint-violet-bg);color:var(--tint-violet-ink);}.de-swatch--path{background:#bae6fd;color:#0f172a;}.de-swatch--visited{background:#e2e8f0;color:#0f172a;}
      .de-state{display:flex;gap:14px;flex-wrap:wrap;font-size:13px}
      .de-scene{min-width:0;max-width:100%}
      .de-state span,.de-legend span{overflow-wrap:anywhere;max-width:100%}
      @media (max-width:420px){
        .de-scene{gap:8px}
        .de-scene svg{max-width:100%}
        .de-name{font-size:10px}
        .de-label{font-size:9px}
        .de-legend{gap:6px;font-size:11px}
        .de-state{gap:6px 10px;font-size:12px}
      }
    `}</style>
  </div>
}
