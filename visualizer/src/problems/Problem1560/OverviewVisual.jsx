// Overview visual: circular track, rounds walk clockwise segment by segment, count passes per sector. Own route.
const P = 'p1560'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:340px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
// Four sectors on a circle; sector 1 at the top, numbered clockwise.
const SEC = [[190, 40], [300, 110], [190, 180], [80, 110]]
const STEPS = [
  'Four sectors on a circular track. A route of rounds starts at sector 1.',
  'Round 1 runs clockwise from sector 1 to sector 3: sectors 1, 2 and 3 are each passed.',
  'Round 2 runs from sector 3 back to sector 1 going clockwise: sectors 3, 4 and 1 are passed.',
  'Sectors 1 and 3 were passed twice, the busiest ones. Return the most visited sectors.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 220" role="img" aria-label="Circular track with four sectors and a route between sectors 1 and 3">
          <circle cx="190" cy="110" r="70" fill="none" stroke="var(--border)" strokeWidth="2" />
          {SEC.map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="18" fill="var(--surface2)" stroke="var(--border)" />
              <text x={cx} y={cy + 5} textAnchor="middle" fontSize="13" fill="var(--text)">{i + 1}</text>
            </g>
          ))}
          <path className={`${P}-hl`} style={at(1)} d="M190 40 A70 70 0 0 1 190 180" fill="none" stroke="var(--primary)" strokeWidth="5" />
          <path className={`${P}-hl`} style={at(2)} d="M190 180 A70 70 0 0 1 190 40" fill="none" stroke="var(--primary)" strokeWidth="5" strokeDasharray="6 4" />
          <g className={`${P}-hl`} style={at(3)}>
            <rect x="290" y="20" width="80" height="26" rx="6" fill="var(--primary)" />
            <text x="330" y="38" textAnchor="middle" fontSize="11" fill="var(--surface2)">1 and 3 win</text>
          </g>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the sectors passed most often.</div>
      </div>
    </>
  )
}
