// Overview visual: minimum days to eat N oranges, shown as a path of counts. Own wording.
const P = 'p1553'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:420px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const STEPS = [
  'A pile of 10 oranges. Each day you eat one, or take half, or take two thirds of what remains.',
  'Eat one orange: 9 left. The day is spent on that one orange.',
  'Take two thirds of 9: eat 6, leaving 3. Each day counts once, however many it removes.',
  'Take two thirds of 3: eat 2, leaving 1. Then one more day clears the last orange.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
const NODES = [[40, '10'], [130, '9'], [220, '3'], [310, '1']]
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 360 110" role="img" aria-label="Count path 10, 9, 3, 1, 0">
          {NODES.map(([cx, label], k) => (
            <g key={label}>
              <circle className={`${P}-hl`} style={at(k)} cx={cx} cy="45" r="20" fill="var(--primary)" />
              <circle cx={cx} cy="45" r="20" fill="none" stroke="var(--border)" />
              <text x={cx} y="50" textAnchor="middle" fontSize="14" fill="var(--text)">{label}</text>
            </g>
          ))}
          <text x="350" y="50" fontSize="14" fill="var(--text-dim)">0</text>
          <text x="40" y="95" textAnchor="middle" fontSize="10" fill="var(--text-dim)">start</text>
          <text x="310" y="95" textAnchor="middle" fontSize="10" fill="var(--text-dim)">one left</text>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: reach 0 in the fewest days.</div>
      </div>
    </>
  )
}
