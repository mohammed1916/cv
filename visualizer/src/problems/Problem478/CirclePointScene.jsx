// Unique scene for Problem 478: the disk, the demo points already returned, and the
// current draw as an angle and a radius. It reads only the frame it is given.
const SIZE = 260
const HALF = SIZE / 2
const DISK = 110

export default function CirclePointScene({ run, step }) {
  const { radius, xCenter, yCenter } = run.input
  const scale = DISK / radius
  const toPixel = (x, y) => ({ px: HALF + (x - xCenter) * scale, py: HALF - (y - yCenter) * scale })
  const current = step.x !== null && step.x !== undefined ? toPixel(step.x, step.y) : null
  return <div className="cp-scene">
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`Circle of radius ${radius} centred at (${xCenter}, ${yCenter})`}>
      <circle cx={HALF} cy={HALF} r={DISK} className="cp-disk" />
      <line x1={HALF} y1={HALF} x2={HALF + DISK} y2={HALF} className="cp-axis" />
      <circle cx={HALF} cy={HALF} r={3} className="cp-centre" />
      {step.points.map((point, index) => {
        const { px, py } = toPixel(point.x, point.y)
        return <circle key={index} cx={px} cy={py} r={4} className="cp-point" />
      })}
      {current && <>
        <line x1={HALF} y1={HALF} x2={current.px} y2={current.py} className="cp-ray" />
        <circle cx={current.px} cy={current.py} r={6} className="cp-current" />
      </>}
    </svg>
    <dl className="cp-facts" aria-label="Current draw">
      <dt>Sample</dt><dd>{step.sample ?? '–'}</dd>
      <dt>Angle unit</dt><dd>{step.angleUnit === null ? '–' : step.angleUnit.toFixed(4)}</dd>
      <dt>Radius unit u</dt><dd>{step.radiusUnit === null ? '–' : step.radiusUnit.toFixed(4)}</dd>
      <dt>r = sqrt(u) × R</dt><dd>{step.r === null ? '–' : step.r.toFixed(4)}</dd>
    </dl>
    <p className="cp-note">Points are uniform in area: a point is equally likely in any region of equal area. The square root of u makes the distance grow with the square root of the draw.</p>
    <style>{`
      .cp-scene{display:flex;flex-direction:column;gap:10px;padding:12px;max-width:360px}
      .cp-scene svg{width:100%;height:auto;max-height:300px}
      .cp-disk{fill:var(--surface2);stroke:#0284c7;stroke-width:2}
      .cp-axis{stroke:var(--border);stroke-dasharray:3 3}
      .cp-centre{fill:#111827}
      .cp-point{fill:#94a3b8}
      .cp-ray{stroke:#f59e0b;stroke-width:2}
      .cp-current{fill:#f59e0b;stroke:#92400e;stroke-width:2}
      .cp-facts{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:0;font-size:12px}
      .cp-facts dt{color:var(--text-muted)}
      .cp-facts dd{margin:0;font:600 12px monospace}
      .cp-note{margin:0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
