// Unique scene for Problem 366: the tree drawn with each node labelled by its round once known,
// the current node highlighted, and the rounds as lists. It reads only the frame it is given.
const W = 560
const H = 260
const R = 20

// Heap-indexed layout: depth from the index, x from in-order position among present nodes.
function layout(arr) {
  const pos = new Map()
  let counter = 0
  function walk(i, depth) {
    if (i >= arr.length || arr[i] === null) return
    walk(2 * i + 1, depth + 1)
    pos.set(i, { x: 0, y: 0, depth, order: counter++ })
    walk(2 * i + 2, depth + 1)
  }
  walk(0, 0)
  const total = Math.max(counter, 1)
  const maxDepth = Math.max(0, ...[...pos.values()].map(p => p.depth))
  for (const p of pos.values()) {
    p.x = 40 + ((W - 80) * (p.order + 0.5)) / total
    p.y = 36 + (maxDepth === 0 ? 0 : ((H - 72) * p.depth) / maxDepth)
  }
  return pos
}

export default function Problem366Scene({ run, step }) {
  const arr = run.input
  const pos = layout(arr)
  const visited = new Set(step.visited)
  const edges = []
  pos.forEach((p, i) => {
    for (const c of [2 * i + 1, 2 * i + 2]) {
      if (pos.has(c)) edges.push({ from: p, to: pos.get(c), key: `${i}-${c}` })
    }
  })
  return <div className="p366-scene">
    <section aria-label="Tree">
      <h4>Tree (leaves are round 0)</h4>
      <svg viewBox={`0 0 ${W} ${H}`} className="p366-svg" role="img" aria-label="Binary tree with rounds">
        {edges.map(edge => <line key={edge.key} x1={edge.from.x} y1={edge.from.y} x2={edge.to.x} y2={edge.to.y} className="p366-edge" />)}
        {[...pos.entries()].map(([i, p]) => {
          const current = step.current === i
          const done = visited.has(i)
          const round = step.heights[i]
          const cls = current ? 'p366-node--current' : done ? 'p366-node--done' : 'p366-node--pending'
          return <g key={i}>
            <circle cx={p.x} cy={p.y} r={R} className={cls} />
            <text x={p.x} y={p.y + 4} textAnchor="middle" className="p366-val">{arr[i]}</text>
            {round !== undefined && <text x={p.x} y={p.y + R + 12} textAnchor="middle" className="p366-round">round {round}</text>}
          </g>
        })}
      </svg>
      <p className="p366-caption">{step.current === null ? 'No node is active.' : `Active node: ${arr[step.current]} (index ${step.current})`}</p>
    </section>
    <section aria-label="Rounds">
      <h4>Rounds removed so far</h4>
      {step.groups.length === 0 ? <span className="p366-empty">none yet</span>
        : step.groups.map((group, r) => <div key={r} className="p366-group">
          <strong>Round {r}</strong>
          <span>{group.map((value, k) => <b key={`${k}-${value}`}>{value}</b>)}</span>
        </div>)}
    </section>
    <style>{`
      .p366-scene{display:flex;flex-direction:column;gap:12px}
      .p366-scene h4{margin:0 0 6px;font-size:12px}
      .p366-svg{width:100%;max-width:${W}px;height:auto;display:block}
      .p366-edge{stroke:var(--border);stroke-width:2}
      .p366-node--pending{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
      .p366-node--done{fill:#dcfce7;stroke:#22c55e;stroke-width:2}
      .p366-node--current{fill:#fbbf24;stroke:#f59e0b;stroke-width:3}
      .p366-val{font-size:12px;font-weight:700;fill:var(--text)}
      .p366-round{font-size:10px;fill:#15803d;font-weight:700}
      .p366-caption{margin:4px 0 0;font-size:11px;color:var(--text-muted)}
      .p366-group{display:flex;gap:8px;align-items:center;padding:6px;border:1px solid var(--border);border-radius:6px;margin-bottom:4px;font-size:12px}
      .p366-group b{padding:2px 6px;border-radius:4px;background:#dcfce7;color:#15803d}
      .p366-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
