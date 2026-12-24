// Overview visual: each value as binary bits; one increment per set bit, doublings set by the longest value. Own values.
const P = 'p1558'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:420px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const ROWS = [[4, '100', 1], [2, '010', 1], [5, '101', 2]]
const STEPS = [
  'Target [4, 2, 5] starts as zeros. Single +1 steps build each value bit by bit.',
  'Each 1 bit costs one single increment: 4 = 100 costs 1, 2 = 010 costs 1, 5 = 101 costs 2.',
  'Doubling every element at once shifts every bit left. The longest value, 5 with 3 bits, needs 2 doublings.',
  'Total = 1 + 1 + 2 increments + 2 doublings = 6 operations.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 150" role="img" aria-label="Binary bits of 4, 2 and 5 with set bits highlighted">
          {ROWS.map(([v, bits, ones], r) => (
            <g key={v} transform={`translate(0 ${r * 40})`}>
              <text x="20" y="30" fontSize="13" fill="var(--text)">{v}</text>
              {bits.split('').map((b, i) => (
                <g key={i} className={b === '1' ? `${P}-hl` : undefined} style={b === '1' ? at(1) : undefined}>
                  <rect x={70 + i * 40} y="10" width="32" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" />
                  <text x={86 + i * 40} y="30" textAnchor="middle" fontSize="14" fill="var(--text)">{b}</text>
                </g>
              ))}
              <text x="210" y="30" fontSize="11" fill="var(--text-dim)">{ones} increment{ones > 1 ? 's' : ''}</text>
            </g>
          ))}
          <g className={`${P}-hl`} style={at(2)}>
            <rect x="60" y="122" width="260" height="24" rx="6" fill="var(--surface2)" stroke="var(--primary)" />
            <text x="190" y="139" textAnchor="middle" fontSize="12" fill="var(--text)">3 bit positions: 2 doublings</text>
          </g>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: total increments plus the doublings needed by the largest value.</div>
      </div>
    </>
  )
}
