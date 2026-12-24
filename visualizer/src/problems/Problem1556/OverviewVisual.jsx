// Overview visual: digits read from the right, a dot after every three. Own wording, invented number.
const P = 'p1556'
const CSS = `.${P}-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px;color:var(--text);font-size:12px}
.${P}-svg{width:100%;max-width:420px;height:auto}
.${P}-stack{display:grid;width:100%;max-width:420px;text-align:center}
.${P}-cap{grid-area:1/1;opacity:0;animation:${P}-cap 12s infinite}
.${P}-hl{animation:${P}-hl 12s infinite;opacity:.25}
.${P}-goal{color:var(--primary);font-weight:600;text-align:center}
@keyframes ${P}-hl{0%{opacity:.25}2%,22%{opacity:1}25%,100%{opacity:.25}}
@keyframes ${P}-cap{0%{opacity:0}2%,22%{opacity:1}25%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.${P}-wrap *{animation:none!important}.${P}-hl{opacity:1!important}.${P}-cap{opacity:0}.${P}-cap.${P}-first{opacity:1}}`
const DIGITS = '5081920'.split('')
const STEPS = [
  'The number 5081920 has seven digits. Read it from the right end.',
  'The first three digits from the right are 0, 2, 9: that is one complete group.',
  'The next three are 8, 0, 1: a dot goes in front of this group as well.',
  'The last digit is 5. Output: 5.081.920.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 110" role="img" aria-label="Digits 5 0 8 1 9 2 0 read from the right with dots between groups">
          {DIGITS.map((d, i) => {
            const cx = 30 + i * 46
            const group = 6 - i
            const k = group < 3 ? 1 : group < 6 ? 2 : 3
            return (
              <g key={i} className={`${P}-hl`} style={at(k)}>
                <rect x={cx - 15} y="25" width="30" height="36" rx="5" fill="var(--surface2)" stroke="var(--border)" />
                <text x={cx} y="49" textAnchor="middle" fontSize="16" fill="var(--text)">{d}</text>
              </g>
            )
          })}
          <text x="170" y="90" textAnchor="middle" fontSize="18" fill="var(--primary)">5 . 081 . 920</text>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: a dot between every group of three digits, counted from the right.</div>
      </div>
    </>
  )
}
