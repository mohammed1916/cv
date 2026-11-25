// Unique scene for Problem 559: the N-ary tree drawn by level, the active node, the child being
// visited, the depths already returned, and the call stack. It reads only the frame it is given.
const WIDTH = 420
const HEIGHT = 300

function layout(nodes) {
  const positions = new Map()
  const levels = new Map()
  for (const node of nodes) {
    if (!levels.has(node.depth)) levels.set(node.depth, [])
    levels.get(node.depth).push(node)
  }
  const maxDepth = Math.max(1, ...levels.keys())
  for (const [depth, row] of levels) {
    row.forEach((node, index) => {
      const x = row.length === 1 ? WIDTH / 2 : 30 + (index * (WIDTH - 60)) / (row.length - 1)
      const y = 26 + ((depth - 1) * (HEIGHT - 60)) / Math.max(1, maxDepth - 1)
      positions.set(node.id, { x, y })
    })
  }
  return positions
}

export default function MaxDepthNaryScene({ run, step }) {
  const nodes = run.nodes
  if (nodes.length === 0) {
    return <div className="md-scene"><span className="md-empty">Empty tree: the depth is 0.</span></div>
  }
  const positions = layout(nodes)
  const returned = new Map(step.returned)
  const active = step.node
  const processing = step.child
  return <div className="md-scene">
    <svg role="img" aria-label="N-ary tree" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="md-svg">
      {nodes.flatMap(node => node.children.map(childId => {
        const from = positions.get(node.id)
        const to = positions.get(childId)
        return <line key={`${node.id}-${childId}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="md-edge" />
      }))}
      {nodes.map(node => {
        const pos = positions.get(node.id)
        const state = node.id === active ? 'md-node--active' : node.id === processing ? 'md-node--child'
          : returned.has(node.id) ? 'md-node--done' : ''
        return <g key={node.id} className={`md-node ${state}`}>
          <circle cx={pos.x} cy={pos.y} r="18" />
          <text x={pos.x} y={pos.y + 5} textAnchor="middle">{node.val}</text>
          {returned.has(node.id) && <text x={pos.x} y={pos.y + 36} textAnchor="middle" className="md-depth">d={returned.get(node.id)}</text>}
        </g>
      })}
    </svg>
    <div className="md-grid">
      <section aria-label="Call stack">
        <h4>Call stack</h4>
        {step.calls.length === 0 ? <span className="md-empty">no active calls</span>
          : <ol className="md-stack">{step.calls.map((value, index) => <li key={index}>maxDepth({value})</li>)}</ol>}
      </section>
      <section aria-label="Depth result">
        <h4>{step.phase === 'done' ? 'Maximum depth' : 'Depth values so far'}</h4>
        {step.depth !== null && step.depth !== undefined && step.phase !== 'check' && step.phase !== 'loop'
          ? <div className="md-result">{step.depth}</div>
          : <span className="md-empty">{step.best === null ? 'not computed yet' : `best child depth so far: ${step.best}`}</span>}
      </section>
    </div>
    <style>{`
      .md-scene{display:flex;flex-direction:column;gap:12px}
      .md-scene h4{margin:0 0 6px;font-size:12px}
      .md-svg{width:100%;max-width:${WIDTH}px;height:auto;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .md-edge{stroke:var(--text-muted);stroke-width:2}
      .md-node circle{fill:var(--surface2);stroke:var(--text-muted);stroke-width:2}
      .md-node text{fill:var(--text);font-size:13px;font-weight:700;font-family:monospace}
      .md-node--child circle{fill:#38bdf8;stroke:#38bdf8}
      .md-node--active circle{fill:#22c55e;stroke:#22c55e}
      .md-node--done circle{fill:#a78bfa;stroke:#a78bfa}
      .md-node--child text,.md-node--active text,.md-node--done text{fill:#111827}
      .md-depth{fill:#7e56f8!important;font-size:11px!important}
      .md-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      .md-stack{margin:0;padding-left:18px;font-family:monospace;font-size:12px}
      .md-result{font-size:22px;font-weight:700;font-family:monospace;color:#15803d}
      .md-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
