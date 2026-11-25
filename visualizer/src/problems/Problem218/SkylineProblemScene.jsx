// Unique scene for Problem 218: the buildings as outlines, a sweep line at the current x,
// the skyline drawn so far, and the active heights. Reads only the frame it receives.
const WIDTH = 480
const HEIGHT = 200
const PAD = 12

export default function SkylineProblemScene({ run, step }) {
  const buildings = run.input
  const xMin = Math.min(...buildings.map(([left]) => left))
  const xMax = Math.max(...buildings.map(([, right]) => right))
  const hMax = Math.max(...buildings.map(([, , height]) => height), 1)
  const X = x => PAD + ((x - xMin) / Math.max(xMax - xMin, 1)) * (WIDTH - 2 * PAD)
  const Y = h => HEIGHT - PAD - (h / hMax) * (HEIGHT - 2 * PAD)

  // Step-shaped skyline: horizontal run at the old height, then a vertical rise or fall at x.
  let skyline = ''
  step.result.forEach(([x, h], index) => {
    if (index === 0) skyline += `M ${X(x)} ${Y(0)} L ${X(x)} ${Y(h)}`
    else skyline += ` L ${X(x)} ${Y(step.result[index - 1][1])} L ${X(x)} ${Y(h)}`
  })

  return <div className="sk218-scene">
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="Buildings, sweep line and skyline so far" className="sk218-svg">
      {buildings.map(([left, right, height], index) => (
        <rect key={index} x={X(left)} y={Y(height)} width={Math.max(X(right) - X(left), 1)} height={Y(0) - Y(height)}
          className={`sk218-building${step.buildingIndex === index ? ' sk218-building--current' : ''}`} />
      ))}
      {skyline && <path d={skyline} className="sk218-skyline" />}
      {step.result.map(([x, h], index) => <circle key={index} cx={X(x)} cy={Y(h)} r={3} className="sk218-point" />)}
      {step.x !== null && <line x1={X(step.x)} x2={X(step.x)} y1={PAD} y2={HEIGHT - PAD} className="sk218-sweep" />}
    </svg>
    <div className="sk218-meta">
      <span>Sweep x: <b>{step.x ?? '—'}</b></span>
      <span>Skyline height: <b>{step.top ?? '—'}</b></span>
      <span>Key points: <b>{step.result.length}</b></span>
    </div>
    <section aria-label="Active heights">
      <h4>Active building heights (height × count)</h4>
      <div className="sk218-active">
        {step.counts.length === 0 ? <span className="sk218-empty">none active</span>
          : step.counts.map(({ height, count }) => <span key={height} className="sk218-chip">{height} × {count}</span>)}
      </div>
    </section>
    <style>{`
      .sk218-scene{display:flex;flex-direction:column;gap:10px}
      .sk218-scene h4{margin:0 0 6px;font-size:12px}
      .sk218-svg{width:100%;height:auto;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .sk218-building{fill:rgba(100,116,139,.25);stroke:var(--text-muted);stroke-width:1}
      .sk218-building--current{fill:rgba(251,191,36,.45);stroke:#b45309}
      .sk218-skyline{fill:none;stroke:#ef4444;stroke-width:2.5}
      .sk218-point{fill:#ef4444}
      .sk218-sweep{stroke:#2563eb;stroke-width:1.5;stroke-dasharray:4 3}
      .sk218-meta{display:flex;flex-wrap:wrap;gap:14px;font-size:13px}
      .sk218-active{display:flex;flex-wrap:wrap;gap:6px;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .sk218-chip{padding:3px 8px;border:1px solid #0ea5e9;border-radius:999px;background:#e0f2fe;color:#0c4a6e;font-size:12px;font-weight:700}
      .sk218-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
