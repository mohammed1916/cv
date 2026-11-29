// Unique scene for Problem 462: values on a number line, the chosen median, the distance being
// measured and the running total. It reads only the frame it is given.
const WIDTH = 360
const PAD = 24

export default function Problem462Scene({ run, step }) {
  const values = step.values ?? run.input
  const low = Math.min(...run.input, step.median ?? run.input[0])
  const high = Math.max(...run.input, step.median ?? run.input[0])
  const span = high - low || 1
  const x = value => PAD + ((value - low) / span) * (WIDTH - 2 * PAD)
  const sortedPhase = step.phase !== 'start'
  const current = step.index === null || step.index === undefined ? null : values[step.index]
  const medianX = sortedPhase && step.median !== undefined ? x(step.median) : null

  return <div className="p462-scene">
    <section aria-label="Values on a number line">
      <h4>Values on a number line</h4>
      <svg className="p462-line" viewBox={`0 0 ${WIDTH} 96`} role="img" aria-label="Number line of array values">
        <line x1={PAD} y1={64} x2={WIDTH - PAD} y2={64} stroke="var(--border)" strokeWidth="2" />
        {medianX !== null && <line x1={medianX} y1={20} x2={medianX} y2={74} stroke="#10b981" strokeWidth="2" strokeDasharray="4 3" />}
        {medianX !== null && <text x={medianX} y={14} textAnchor="middle" fontSize="11" fill="#047857" fontWeight="700">median {step.median}</text>}
        {current !== null && medianX !== null && <line x1={x(current)} y1={44} x2={medianX} y2={44} stroke="#f59e0b" strokeWidth="3" />}
        {current !== null && <text x={x(current)} y={36} textAnchor="middle" fontSize="11" fill="#92400e" fontWeight="700">{step.diff}</text>}
        {values.map((value, index) => {
          const isCurrent = step.index === index
          return <circle key={`${index}-${value}`} cx={x(value)} cy={64} r={isCurrent ? 7 : 5}
            fill={isCurrent ? '#fbbf24' : '#3b82f6'} stroke={isCurrent ? '#b45309' : '#1e40af'} strokeWidth="1.5" />
        })}
      </svg>
    </section>

    <section aria-label="Array values">
      <h4>{sortedPhase ? 'Sorted values' : 'Array values'}</h4>
      <div className="p462-chips">
        {values.map((value, index) => {
          const isMedian = sortedPhase && index === step.medianIndex
          const isCurrent = step.index === index
          return <span key={`${index}-${value}`} className={`p462-chip${isCurrent ? ' p462-chip--current' : ''}${isMedian ? ' p462-chip--median' : ''}`}>
            {value}{isMedian ? ' (median)' : ''}
          </span>
        })}
      </div>
    </section>

    <div className="p462-tiles">
      <div className="p462-tile">
        <span>Target median</span>
        <strong>{sortedPhase && step.median !== undefined ? step.median : '?'}</strong>
      </div>
      <div className="p462-tile p462-tile--total">
        <span>Total moves</span>
        <strong>{step.moves}</strong>
        <small>{current !== null ? `|${current} - ${step.median}| = ${step.diff}` : ''}</small>
      </div>
    </div>

    <p className="p462-note">Each dashed segment is the distance one value moves. Choosing the median keeps the total smallest.</p>

    <style>{`
      .p462-scene{display:flex;flex-direction:column;gap:12px}
      .p462-scene h4{margin:0 0 6px;font-size:12px}
      .p462-line{width:100%;max-width:${WIDTH}px;height:auto;display:block}
      .p462-chips{display:flex;flex-wrap:wrap;gap:6px}
      .p462-chip{padding:4px 8px;border:1px solid #3b82f6;border-radius:4px;background:#dbeafe;color:#1e40af;font-size:12px;font-weight:600}
      .p462-chip--current{background:#fef08a;border-color:#eab308;color:#713f12}
      .p462-chip--median{background:#d1fae5;border-color:#10b981;color:#047857}
      .p462-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .p462-tile{padding:10px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:4px;font-size:12px}
      .p462-tile strong{font-size:20px;font-family:monospace}
      .p462-tile small{color:var(--text-muted)}
      .p462-tile--total{background:#fecdd3;border-color:#f87171;color:#0f172a;}
      .p462-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
