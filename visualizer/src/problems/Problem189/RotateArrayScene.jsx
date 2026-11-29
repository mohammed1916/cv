// Unique scene for Problem 189: the items sit on a ring, the active reversal range is shaded,
// and the final ring turns by the effective k so the wrapped positions are visible.
export default function RotateArrayScene({ run, step }) {
  const n = step.nums.length
  const cx = 140
  const cy = 140
  const radius = Math.min(105, Math.max(56, n * 9))
  const rotation = step.phase === 'done' ? (step.effectiveK / n) * 360 : 0
  const inRange = idx => step.segLo >= 0 && idx >= step.segLo && idx <= step.segHi
  const isSwap = idx => step.lo === idx || step.hi === idx

  return <div className="ra-scene">
    <section aria-label="Ring of items">
      <h4>Items on a ring (k = {run.input.k}, effective k = {step.effectiveK})</h4>
      <svg width="280" height="280" viewBox="0 0 280 280" role="img" aria-label="Ring of items">
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="var(--text)" strokeWidth="1.5" />
        <g style={{ transform: `rotate(${rotation}deg)`, transformOrigin: `${cx}px ${cy}px`, transition: 'transform 0.5s ease' }}>
          {step.nums.map((value, idx) => {
            const angle = ((idx / n) * 360 - 90) * (Math.PI / 180)
            const x = cx + radius * Math.cos(angle)
            const y = cy + radius * Math.sin(angle)
            const active = isSwap(idx)
            return <g key={idx}>
              <circle cx={x} cy={y} r="17" fill={active ? '#fbbf24' : inRange(idx) ? '#bfdbfe' : '#f3f4f6'} stroke={active ? '#b45309' : '#0ea5e9'} strokeWidth={active ? 2 : 1} />
              <text x={x} y={y} textAnchor="middle" dy="0.35em" fontSize="12" fontWeight="700" fill="#1e3a8a">{value}</text>
              <text x={x} y={y + 30} textAnchor="middle" fontSize="10" fill="var(--text-muted)">{idx}</text>
            </g>
          })}
        </g>
      </svg>
    </section>
    <section aria-label="Array in order">
      <h4>Array now</h4>
      <div className="ra-strip">
        {step.nums.map((value, idx) => <span key={idx} className={`ra-cell${isSwap(idx) ? ' ra-cell--swap' : inRange(idx) ? ' ra-cell--range' : ''}`}>
          <b>{value}</b><small>{idx}</small>
        </span>)}
      </div>
      <p className="ra-note">{step.segment ? `Reversing positions ${step.segLo}..${step.segHi}` : step.phase === 'done' ? 'Done: rotated right in place.' : 'Start: no reversal yet.'}</p>
    </section>

    <style>{`
      .ra-scene{display:flex;flex-direction:column;gap:12px;align-items:flex-start}
      .ra-scene h4{margin:0 0 6px;font-size:12px}
      .ra-strip{display:flex;flex-wrap:wrap;gap:4px}
      .ra-cell{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:1px solid var(--border);border-radius:4px;background:#f3f4f6;color:#111827}
      .ra-cell small{font-size:10px;color:var(--text-muted)}
      .ra-cell--range{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .ra-cell--swap{background:#fbbf24;border-color:#b45309;font-weight:700;color:#0f172a;}
      .ra-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
