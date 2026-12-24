// Overview visual: warehouse rooms, capacity is the lowest ceiling on the way in, boxes enter from the left. Own heights.
const P = 'p1564'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const ROOMS = [4, 6, 2, 5]
const CAP = [4, 4, 2, 2] // lowest ceiling from the entrance up to each room
const BASE = 150
const X = i => 60 + i * 70
const STEPS = [
  'Boxes enter from the left. A room can take a box only if the box fits under every ceiling on its way in.',
  'Room capacity is the lowest ceiling so far: rooms have capacity 4, 4, 2, 2 (dashed lines).',
  'A box of height 5 is taller than every capacity (largest is 4), so it cannot be placed and is skipped.',
  'A box of height 3 fits under the capacity 4 of room 1, so it goes in and that room is used.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 340 180" role="img" aria-label="Four rooms with capacity lines 4, 4, 2, 2 and a box of height 3 entering room 1">
          <line x1="20" y1={BASE} x2="330" y2={BASE} stroke="var(--border)" strokeWidth="2" />
          {ROOMS.map((h, i) => (
            <g key={i}>
              <rect x={X(i) - 20} y={BASE - h * 14} width="40" height={h * 14} fill="var(--surface2)" stroke="var(--border)" />
              <line x1={X(i) - 26} y1={BASE - CAP[i] * 14} x2={X(i) + 26} y2={BASE - CAP[i] * 14} stroke="var(--text-dim)" strokeDasharray="4 3" />
              <text x={X(i)} y={BASE + 16} textAnchor="middle" fontSize="11" fill="var(--text-dim)">room {i + 1}</text>
            </g>
          ))}
          <g className={`${P}-hl`} style={at(2)}>
            <rect x="0" y={BASE - 56} width="30" height="30" fill="var(--text-dim)" />
            <text x="15" y={BASE - 36} textAnchor="middle" fontSize="12" fill="var(--surface2)">5</text>
            <text x="60" y={BASE - 70} fontSize="11" fill="var(--text)">too tall: skip</text>
          </g>
          <g className={`${P}-hl`} style={at(3)}>
            <rect x={X(0) - 14} y={BASE - 3 * 14 - 2} width="28" height="28" fill="var(--primary)" />
            <text x={X(0)} y={BASE - 3 * 14 + 16} textAnchor="middle" fontSize="12" fill="var(--surface2)">3</text>
          </g>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: count the boxes that fit into a room.</div>
      </div>
    </>
  )
}
