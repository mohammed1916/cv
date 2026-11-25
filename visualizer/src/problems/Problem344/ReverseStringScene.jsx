// Unique scene for Problem 344: the character row as a rope of beads, with the l and r
// pointers, the pair being swapped, and the already-finished positions.
export default function ReverseStringScene({ run, step }) {
  const arr = step.arr
  const count = arr.length
  const width = 360
  const xFor = index => (count <= 1 ? width / 2 : 20 + (index / (count - 1)) * (width - 40))
  const swapped = step.swapped ?? []
  const finished = step.done ? arr.map((_, index) => index) : []
  return <div className="rs-scene">
    <h3 className="rs-message">{step.message}</h3>
    <svg className="rs-rope" viewBox={`0 0 ${width} 110`} role="img" aria-label="Characters as beads on a rope with two pointers">
      <line x1={20} y1={70} x2={width - 20} y2={70} stroke="var(--border)" strokeWidth={2} />
      {arr.map((ch, index) => {
        const isL = index === step.l && !step.done
        const isR = index === step.r && !step.done
        const isSwap = swapped.includes(index)
        const fill = isSwap ? '#fbbf24' : isL ? '#3b82f6' : isR ? '#ef4444' : finished.includes(index) ? '#22c55e' : 'var(--surface2)'
        return <g key={index}>
          <circle cx={xFor(index)} cy={70} r={isL || isR ? 15 : 12} fill={fill} stroke="var(--border)" />
          <text x={xFor(index)} y={75} textAnchor="middle" fontSize={13} fontFamily="monospace" fill={isL || isR || isSwap ? '#0f172a' : 'var(--text)'}>{ch === ' ' ? '␠' : ch}</text>
          <text x={xFor(index)} y={100} textAnchor="middle" fontSize={10} fill="var(--text-muted)">{index}</text>
          {isL && <text x={xFor(index)} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill="#3b82f6">l</text>}
          {isR && <text x={xFor(index)} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ef4444">r</text>}
        </g>
      })}
    </svg>
    <div className="rs-array" aria-label="Array state">
      {arr.map((ch, index) => <span key={index} className={`rs-cell${swapped.includes(index) ? ' rs-cell--swap' : ''}`}>{ch === ' ' ? '␠' : ch}</span>)}
    </div>
    <p className="rs-note">{step.done ? 'Pointers have met: the middle character of an odd length stays in place.' : `l = ${step.l}, r = ${step.r}`}</p>
    <style>{`
      .rs-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .rs-message{margin:0;font-size:14px}
      .rs-rope{width:100%;max-width:${width}px;height:auto}
      .rs-array{display:flex;gap:4px;flex-wrap:wrap}
      .rs-cell{min-width:28px;padding:4px 6px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);text-align:center;font-family:monospace;font-size:14px}
      .rs-cell--swap{background:#fbbf24;color:#0f172a;font-weight:700}
      .rs-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
