// Overview visual: a single island; one day suffices if some cell is a cut point, otherwise two days. Own grids.
const P = 'p1568'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const STEPS = [
  'One island is connected. Ask: can flooding a single land cell split it? That cell would be a cut point.',
  'Flooding an end cell of the chain leaves the rest connected, so the end is not a cut point.',
  'Flooding the middle cell of the chain splits the island in two: the answer is 1 day.',
  'A 2 by 2 block has no cut point, so flood one cell, then another: two days always suffice.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
const cell = (x, y, key, extra) => (
  <rect key={key} x={x} y={y} width="30" height="30" rx="4" fill="var(--surface2)" stroke="var(--border)" {...extra} />
)
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 150" role="img" aria-label="A chain of three land cells and a two by two block">
          {cell(20, 40, 'a')}{cell(54, 40, 'b')}{cell(88, 40, 'c')}
          <rect className={`${P}-hl`} style={at(1)} x="20" y="40" width="30" height="30" rx="4" fill="var(--primary)" />
          <rect className={`${P}-hl`} style={at(2)} x="54" y="40" width="30" height="30" rx="4" fill="var(--primary)" />
          <g className={`${P}-hl`} style={at(2)}>
            <text x="54" y="90" textAnchor="middle" fontSize="10" fill="var(--text-dim)">middle</text>
          </g>
          {cell(200, 40, 'd')}{cell(234, 40, 'e')}{cell(200, 74, 'f')}{cell(234, 74, 'g')}
          <rect className={`${P}-hl`} style={at(3)} x="200" y="40" width="30" height="30" rx="4" fill="var(--primary)" />
          <rect className={`${P}-hl`} style={at(3)} x="234" y="74" width="30" height="30" rx="4" fill="var(--primary)" />
          <text x="150" y="140" textAnchor="middle" fontSize="11" fill="var(--text-dim)">chain (left) and 2 by 2 block (right)</text>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the fewest days of flooding that leave no island.</div>
      </div>
    </>
  )
}
