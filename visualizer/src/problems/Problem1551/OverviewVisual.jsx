// Overview visual: odd values 1,3,...,2n-1 all pulled to the middle value n; the lower half's deficits are the cost. Own n = 6.
const P = 'p1551'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const VALS = [1, 3, 5, 7, 9, 11]
const TARGET = 6
const STEPS = [
  'Odd values 1, 3, 5, 7, 9, 11. Every value must end up equal to the middle value 6.',
  'Lower half: 1 needs 5, 3 needs 3, 5 needs 1. Each operation raises one value while lowering another.',
  'Those deficits add up: 5 + 3 + 1 = 9. The upper half gives up the same amount.',
  'Goal reached: the minimum is 9 operations.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 170" role="img" aria-label="Bars 1 3 5 7 9 11 with a target line at 6">
          <line x1="20" y1={150 - TARGET * 12} x2="360" y2={150 - TARGET * 12} stroke="var(--primary)" strokeDasharray="5 4" />
          <text x="362" y={150 - TARGET * 12 + 4} fontSize="11" fill="var(--primary)">6</text>
          {VALS.map((v, i) => {
            const cx = 50 + i * 60
            const lower = i < 3
            return (
              <g key={v}>
                <rect x={cx - 18} y={150 - v * 12} width="36" height={v * 12} fill="var(--surface2)" stroke="var(--border)" />
                {lower && (
                  <rect className={`${P}-hl`} style={at(1)} x={cx - 18} y={150 - v * 12} width="36" height={(TARGET - v) * 12} fill="var(--primary)" />
                )}
                <text x={cx} y="166" textAnchor="middle" fontSize="11" fill="var(--text-dim)">{v}</text>
              </g>
            )
          })}
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the least total deficit of the lower half.</div>
      </div>
    </>
  )
}
