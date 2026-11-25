// Visual for the convexity check: the polygon drawn in boundary order, with the current turn highlighted.
export default function Problem469Scene({ run, step }) {
  const points = step.points ?? run.input
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const span = Math.max(maxX - minX, maxY - minY, 1)
  const size = 240
  const pad = 20
  const scale = (size - 2 * pad) / span
  // SVG y grows downward; flip so the drawing matches the usual mathematical orientation.
  const project = ([x, y]) => [pad + (x - minX) * scale, size - pad - (y - minY) * scale]
  const projected = points.map(project)
  const polygon = projected.map(([x, y]) => `${x},${y}`).join(' ')
  const turnSet = new Set([step.prev, step.vertex, step.next].filter(value => value !== null && value !== undefined))
  const expectedText = step.expected === null || step.expected === undefined ? 'not set' : step.expected > 0 ? 'positive (+)' : 'negative (-)'

  return (
    <div className="cvx-scene">
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Polygon in boundary order" className="cvx-svg">
        <polygon points={polygon} className="cvx-shape" />
        {projected.map(([x, y], index) => {
          const current = index === step.vertex
          const participant = turnSet.has(index)
          return (
            <g key={index}>
              <circle cx={x} cy={y} r={current ? 7 : 5}
                className={current ? 'cvx-dot--current' : participant ? 'cvx-dot--turn' : 'cvx-dot'} />
              <text x={x + 8} y={y - 8} className="cvx-label">{index}</text>
            </g>
          )
        })}
      </svg>

      <section aria-label="Turn details" className="cvx-details">
        <div><span>Turn at vertex</span><strong>{step.vertex ?? '–'}</strong></div>
        <div><span>Cross product</span><strong>{step.cross ?? '–'}</strong></div>
        <div><span>Required sign</span><strong>{expectedText}</strong></div>
        <div><span>Result</span><strong>{step.result === null || step.result === undefined ? '–' : String(step.result)}</strong></div>
      </section>

      <p role="status" className="cvx-message">{step.message}</p>

      <style>{`
        .cvx-scene{display:flex;flex-direction:column;gap:12px;align-items:center}
        .cvx-svg{width:min(100%,260px);height:auto;background:var(--surface);border:1px solid var(--border);border-radius:6px}
        .cvx-shape{fill:rgba(14,165,233,.12);stroke:#0284c7;stroke-width:2}
        .cvx-dot{fill:#64748b}
        .cvx-dot--turn{fill:#f59e0b}
        .cvx-dot--current{fill:#dc2626}
        .cvx-label{font-size:11px;font-family:monospace;fill:var(--text)}
        .cvx-details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
        .cvx-details div{display:flex;flex-direction:column;gap:4px;padding:8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
        .cvx-details strong{font-size:15px;color:#0c865d}
        .cvx-message{font-size:12px;margin:0;padding:8px;border-radius:4px;background:var(--surface);width:100%}
      `}</style>
    </div>
  )
}
