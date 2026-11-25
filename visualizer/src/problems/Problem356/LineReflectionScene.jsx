// Unique scene for Problem 356: the points on an x-axis with the mirror line at sum/2, the
// current point and its reflected partner, and whether that partner exists in the point set.
// It reads only the frame it is given.
export default function LineReflectionScene({ run, step }) {
  const W = 320, H = 200, pad = 26
  const pts = step.points
  const xs = pts.map(p => p[0])
  const ys = pts.map(p => p[1])
  const lo = Math.min(...xs, 0) - 1
  const hi = Math.max(...xs, 0) + 1
  const yLo = Math.min(...ys, 0) - 1
  const yHi = Math.max(...ys, 0) + 1
  const x = v => pad + ((v - lo) / Math.max(1, hi - lo)) * (W - pad * 2)
  const y = v => H - pad - ((v - yLo) / Math.max(1, yHi - yLo)) * (H - pad * 2)
  const current = step.currentIdx >= 0 ? pts[step.currentIdx] : null
  const keySet = new Set(step.keys)
  const verdict = step.valid === null ? 'checking' : step.valid ? 'reflection exists' : 'no reflection'
  return <div className="lr-scene" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <section aria-label="Points and mirror line">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Points with mirror line {step.sum !== null ? `x = ${step.sum / 2}` : ''}</h4>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W, background: 'var(--surface2)', borderRadius: 6 }} role="img" aria-label="Points and mirror line">
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="var(--border)" />
        <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="var(--border)" />
        {step.sum !== null && <line x1={x(step.sum / 2)} y1={pad} x2={x(step.sum / 2)} y2={H - pad} stroke="#a855f7" strokeDasharray="4 3" />}
        {pts.map(([px, py], idx) => <circle key={`p-${idx}`} cx={x(px)} cy={y(py)} r={idx === step.currentIdx ? 7 : 5}
          fill={idx === step.currentIdx ? '#f59e0b' : '#60a5fa'} />)}
        {step.partner && <circle cx={x(step.partner[0])} cy={y(step.partner[1])} r={6} fill="none"
          stroke={step.valid === false ? '#dc2626' : '#16a34a'} strokeWidth={2} />}
        {current && <text x={x(current[0]) + 8} y={y(current[1]) - 6} fontSize="10" fill="var(--text)">({current[0]}, {current[1]})</text>}
      </svg>
    </section>
    <section aria-label="Partner check">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Partner check: {verdict}</h4>
      <div style={{ fontSize: 12 }}>
        {step.partner ? <>Reflection of ({current[0]}, {current[1]}) is ({step.partner[0]}, {step.partner[1]}): {keySet.has(`${step.partner[0]},${step.partner[1]}`) ? 'present in the set' : 'missing from the set'}</>
          : 'Select a point to reflect.'}
      </div>
    </section>
  </div>
}
