// Unique scene for Problem 447: the point plane with the pivot, the current partner and the
// squared-distance groups. It reads only the frame it is given.
const PALETTE = ['#2563eb', '#d97706', '#16a34a', '#9333ea', '#db2777', '#0d9488', '#ca8a04', '#4f46e5']

export default function BoomerangsScene({ run, step }) {
  const points = run.input
  const size = 260
  const pad = 20
  const xs = points.map(point => point[0])
  const ys = points.map(point => point[1])
  const minX = Math.min(...xs, 0)
  const maxX = Math.max(...xs, 0)
  const minY = Math.min(...ys, 0)
  const maxY = Math.max(...ys, 0)
  const span = Math.max(maxX - minX, maxY - minY, 1)
  const scale = (size - pad * 2) / span
  const px = x => pad + (x - minX) * scale
  const py = y => size - pad - (y - minY) * scale

  const pivot = step.i
  const partner = step.j
  const groupOf = step.d
  const groupColour = new Map(step.groups.map(([d], index) => [d, PALETTE[index % PALETTE.length]]))
  const sameGroup = new Set(points.map((point, index) => index)
    .filter(index => index !== pivot && groupOf !== null && sqDist(points[pivot], point) === groupOf))

  return <div className="bm-scene">
    <section aria-label="Point plane">
      <h4>Points (pivot in red, current partner outlined)</h4>
      <svg viewBox={`0 0 ${size} ${size}`} width="100%" style={{ maxWidth: size, display: 'block' }} role="img" aria-label="Points on a plane">
        <line x1={pad} x2={size - pad} y1={py(0)} y2={py(0)} stroke="#d1d5db" />
        <line x1={px(0)} x2={px(0)} y1={pad} y2={size - pad} stroke="#d1d5db" />
        {pivot !== null && pivot !== undefined && groupOf !== null && (
          <circle cx={px(points[pivot][0])} cy={py(points[pivot][1])} r={Math.sqrt(groupOf) * scale}
            fill="none" stroke="#dc2626" strokeDasharray="4 3" opacity="0.5" />
        )}
        {partner !== null && partner !== undefined && pivot !== null && (
          <line x1={px(points[pivot][0])} y1={py(points[pivot][1])} x2={px(points[partner][0])} y2={py(points[partner][1])}
            stroke="#f59e0b" strokeWidth="2" />
        )}
        {points.map((point, index) => {
          const isPivot = index === pivot
          const isPartner = index === partner
          const inGroup = sameGroup.has(index)
          return <g key={index}>
            <circle cx={px(point[0])} cy={py(point[1])} r={isPivot ? 7 : isPartner ? 6 : 4.5}
              fill={isPivot ? '#dc2626' : inGroup ? '#16a34a' : '#3b82f6'}
              stroke={isPartner ? '#f59e0b' : 'none'} strokeWidth={isPartner ? 3 : 0} />
            <text x={px(point[0]) + 6} y={py(point[1]) - 6} fontSize="10" fill="#374151">{index}</text>
          </g>
        })}
      </svg>
      {step.message && <p className="bm-note">{step.message}</p>}
    </section>
    <section aria-label="Distance groups for the current pivot">
      <h4>{pivot === null || pivot === undefined ? 'Distance groups' : `Distance groups for pivot ${pivot}`}</h4>
      <div className="bm-groups">
        {step.groups.length === 0 ? <span className="bm-empty">empty</span>
          : step.groups.map(([d, count]) => <span key={d} className={`bm-group${d === groupOf ? ' bm-group--hit' : ''}`}
              style={{ borderColor: groupColour.get(d) }}>
              d² = {d}: {count} point{count === 1 ? '' : 's'}
            </span>)}
      </div>
    </section>
    <p className="bm-total" role="status">Boomerangs so far: <b>{step.ans}</b></p>
    <style>{`
      .bm-scene{display:flex;flex-direction:column;gap:12px}
      .bm-scene h4{margin:0 0 6px;font-size:12px}
      .bm-note{margin:6px 0 0;font-size:12px}
      .bm-groups{display:flex;flex-wrap:wrap;gap:6px}
      .bm-group{padding:4px 8px;border:2px solid #cbd5e1;border-radius:6px;background:var(--surface);font-size:12px}
      .bm-group--hit{font-weight:700;background:#dcfce7;color:#0f172a;}
      .bm-empty{font-size:11px;color:var(--text-muted)}
      .bm-total{margin:0;font-size:13px}
    `}</style>
  </div>
}

function sqDist(a, b) {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2
}
