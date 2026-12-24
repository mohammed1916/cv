// Overview visual: piles sorted high to low, rounds take the top three, you take the middle. Own piles.
const P = 'p1561'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
// Piles sorted from largest to smallest: 8 7 4 | 2 2 1
const PILES = [8, 7, 4, 2, 2, 1]
const STEPS = [
  'Six piles of coins, sorted from largest to smallest. Each round takes a group of three from the top.',
  'Round 1: the top three are 8, 7, 4. Alice takes 8, you take the middle one, 7. Bob takes 4.',
  'Round 2: the next three are 2, 2, 1. Alice takes 2, you take the middle 2, Bob takes 1.',
  'Your total is 7 + 2 = 9. Taking the second-largest each round is optimal.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
const ROUND = [0, 0, 0, 1, 1, 1]
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 150" role="img" aria-label="Sorted piles 8 7 4 2 2 1 grouped into two rounds">
          {PILES.map((v, i) => {
            const cx = 35 + i * 57
            const isYou = i === 1 || i === 4
            return (
              <g key={i} className={`${P}-hl`} style={at(ROUND[i] === 0 ? 1 : 2)}>
                <rect x={cx - 22} y={130 - (v * 6 + 20)} width="44" height={v * 6 + 20} rx="6" fill={isYou ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
                <text x={cx} y="140" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text>
              </g>
            )
          })}
          <text x="190" y="12" textAnchor="middle" fontSize="11" fill="var(--text-dim)">blue bars are yours</text>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the total of the middle piles you take across all rounds.</div>
      </div>
    </>
  )
}
