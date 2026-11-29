// Unique scene for Problem 310: the tree in a ring, with leaf layers fading out as they are trimmed.
// It reads only the frame and the parsed run, so seeking backward needs no history.
export default function MinimumHeightTreesScene({ run, step }) {
  const { n, edges } = run.input
  const radius = n <= 2 ? 0 : 100
  const pos = Array.from({ length: n }, (_, i) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / n
    return { x: 130 + radius * Math.cos(angle), y: 130 + radius * Math.sin(angle) }
  })
  const done = step.phase === 'done'
  const inLayer = id => !done && step.leaves.includes(id)
  const fill = id => {
    if (done && step.leaves.includes(id)) return '#22c55e'
    if (inLayer(id)) return '#fbbf24'
    if (step.active === id || step.neighbor === id) return '#38bdf8'
    if (step.removed[id]) return '#e5e7eb'
    return '#c7d2fe'
  }
  return <div className="mht-scene">
    <svg viewBox="0 0 260 260" role="img" aria-label="Tree during leaf trimming">
      {edges.map(([a, b]) => {
        const gone = step.removed[a] || step.removed[b]
        return <line key={`${a}-${b}`} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y}
          stroke={gone ? '#cbd5e1' : '#475569'} strokeWidth={gone ? 1 : 2} strokeDasharray={gone ? '4 3' : undefined} />
      })}
      {pos.map((p, id) => <g key={id}>
        <circle cx={p.x} cy={p.y} r={n > 30 ? 6 : 12} fill={fill(id)} stroke="#334155" />
        {n <= 30 && <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11" fill="#0f172a">{id}</text>}
      </g>)}
    </svg>
    <div className="mht-facts">
      <span><b>remaining</b> {step.remaining}</span>
      <span><b>{done ? 'centres' : 'current layer'}</b> {step.leaves.length ? step.leaves.join(', ') : '—'}</span>
      {!done && <span><b>next layer</b> {step.nextLeaves.length ? step.nextLeaves.join(', ') : '—'}</span>}
    </div>
    <p className="mht-key">Amber: layer being removed · Blue: neighbour being updated · Grey: removed · Green: centre</p>
    <style>{`
      .mht-scene{display:flex;flex-direction:column;gap:8px;align-items:center}
      .mht-scene{max-width:100%;min-width:0}
      .mht-scene svg{display:block;width:100%;max-width:260px;height:auto}
      .mht-facts{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px;max-width:100%}
      .mht-facts span{overflow-wrap:anywhere}
      .mht-key{margin:0;font-size:11px;color:var(--text-muted)}
      @media (max-width:420px){
        .mht-scene{gap:6px}
        .mht-scene svg{max-width:min(260px,100%)}
        .mht-facts{gap:2px 8px;font-size:11px}
        .mht-key{font-size:10px}
      }
    `}</style>
  </div>
}
