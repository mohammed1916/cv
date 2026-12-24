// Overview visual: running lengths of positive and negative-product subarrays, reset at zero, swapped on negatives. Own values.
const P = 'p1567'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:400px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
// value, [positive-product length, negative-product length] after reading it
const COLS = [['1', '1', '0'], ['-2', '0', '2'], ['-3', '3', '1'], ['4', '4', '2']]
const STEPS = [
  'Nothing read yet: the best length is 0. Track two running lengths: one for a positive product, one for a negative product.',
  'Read 1: positive. The positive length becomes 1, the negative length stays 0.',
  'Read -2: negative flips the sign, so the two lengths swap roles. Positive becomes 0, negative becomes 2.',
  'Read -3 then 4: the lengths keep flipping and extending. At 4 the positive length is 4, the whole subarray has a positive product.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 150" role="img" aria-label="Values 1, -2, -3, 4 with positive and negative running lengths">
          <text x="10" y="50" fontSize="11" fill="var(--text-dim)">value</text>
          <text x="10" y="90" fontSize="11" fill="var(--text-dim)">pos</text>
          <text x="10" y="125" fontSize="11" fill="var(--text-dim)">neg</text>
          {COLS.map(([v, pos, neg], i) => {
            const cx = 110 + i * 70
            return (
              <g key={i} className={`${P}-hl`} style={at(i)}>
                <rect x={cx - 24} y="30" width="48" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" />
                <text x={cx} y="48" textAnchor="middle" fontSize="13" fill="var(--text)">{v}</text>
                <text x={cx} y="90" textAnchor="middle" fontSize="15" fill="var(--primary)">{pos}</text>
                <text x={cx} y="125" textAnchor="middle" fontSize="15" fill="var(--text)">{neg}</text>
              </g>
            )
          })}
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: the longest subarray whose product is positive.</div>
      </div>
    </>
  )
}
