// Unique scene for Problem 587: the point plane with the Graham stack drawn as a fence.
// Every value comes from the frame (stack, candidate, removed), so seeking backward is safe.
export default function ErectFenceScene({ run, step }) {
  const all = run.input
  const size = 360
  const pad = 28
  const xs = all.map(p => p[0])
  const ys = all.map(p => p[1])
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const span = Math.max(maxX - minX, maxY - minY, 1)
  const scale = (size - pad * 2) / span
  const toXY = p => ({ x: pad + (p[0] - minX) * scale, y: size - pad - (p[1] - minY) * scale })
  const key = p => `${p[0]},${p[1]}`
  const onStack = new Set(step.stack.map(key))
  const candidate = step.candidate ? key(step.candidate) : null
  const removed = step.removed ? key(step.removed) : null
  const fence = step.stack.length >= 2 ? step.stack.map(toXY) : null

  return <div className="fence-scene">
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" role="img" aria-label="Points and the fence built so far">
      <rect x="0" y="0" width={size} height={size} className="fence-bg" />
      {fence && <polygon points={fence.map(p => `${p.x},${p.y}`).join(' ')} className="fence-line" />}
      {all.map(p => {
        const xy = toXY(p)
        const k = key(p)
        const cls = k === candidate ? 'pt pt--candidate' : k === removed ? 'pt pt--removed'
          : onStack.has(k) ? 'pt pt--fence' : 'pt pt--inside'
        return <g key={k}>
          <circle cx={xy.x} cy={xy.y} r={k === candidate ? 7 : 5} className={cls} />
          <text x={xy.x + 8} y={xy.y - 6} className="pt-label">{k}</text>
        </g>
      })}
    </svg>
    <div className="fence-legend" aria-label="Legend">
      <span><i className="sw sw--fence" /> on fence</span>
      <span><i className="sw sw--candidate" /> candidate</span>
      <span><i className="sw sw--removed" /> popped</span>
      <span><i className="sw sw--inside" /> not on fence yet</span>
    </div>
    <section aria-label="Stack">
      <h4>Stack ({step.stack.length})</h4>
      <div className="fence-stack">
        {step.stack.length === 0 ? <span className="fence-empty">empty</span>
          : step.stack.map((p, i) => <span key={`${i}-${key(p)}`} className="fence-chip">[{key(p)}]</span>)}
      </div>
    </section>
    {step.cross !== null && <p className="fence-cross">cross product = <strong>{step.cross}</strong> ({step.cross < 0 ? 'right turn: pop' : 'left turn or straight: keep'})</p>}
    <style>{`
      .fence-scene{display:flex;flex-direction:column;gap:10px;font-size:13px}
      .fence-bg{fill:var(--surface2,#f8fafc);stroke:var(--border);stroke-width:1}
      .fence-line{fill:rgba(167,139,250,.15);stroke:#a78bfa;stroke-width:2}
      .pt{stroke:#111827;stroke-width:1}
      .pt--inside{fill:#9ca3af}
      .pt--fence{fill:#a78bfa}
      .pt--candidate{fill:#2563eb}
      .pt--removed{fill:#ef4444}
      .pt-label{font-size:10px;fill:var(--text-muted,#64748b)}
      .fence-legend{display:flex;flex-wrap:wrap;gap:10px;font-size:12px}
      .sw{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:middle}
      .sw--fence{background:#a78bfa}.sw--candidate{background:#2563eb}.sw--removed{background:#ef4444}.sw--inside{background:#9ca3af}
      .fence-scene h4{margin:0 0 6px;font-size:12px}
      .fence-stack{display:flex;flex-wrap:wrap;gap:6px;min-height:26px}
      .fence-chip{padding:3px 8px;border:1px solid #a78bfa;border-radius:4px;background:#f5f3ff;color:#5b21b6;font-weight:600;font-size:12px}
      .fence-cross{margin:0;font-size:12px}
      .fence-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
