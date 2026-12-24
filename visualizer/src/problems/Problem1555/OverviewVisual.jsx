// Overview visual: paid and received totals joined back to each user's credit. Own wording, invented rows.
const P = 'p1555'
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
  'Start each user at their stored credit. Ana starts at 100.',
  'Outgoing subquery: total paid by Ana is 30. Each user gets one total.',
  'Incoming subquery: total received by Ana is 50. Built separately, then joined by user.',
  'Final: 100 - 30 + 50 = 120. A negative result would be flagged.',
]
const at = k => ({ animationDelay: `${3 * k}s` })
export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-wrap`}>
        <svg className={`${P}-svg`} viewBox="0 0 380 130" role="img" aria-label="Ana credit 100 minus paid 30 plus received 50 equals 120">
          {[['Credit', '100', 40], ['Paid out', '- 30', 150], ['Received', '+ 50', 260]].map(([label, val, cx], k) => (
            <g key={label} className={`${P}-hl`} style={at(k)}>
              <rect x={cx - 55} y="20" width="110" height="58" rx="8" fill="var(--surface2)" stroke="var(--primary)" />
              <text x={cx} y="42" textAnchor="middle" fontSize="11" fill="var(--text-dim)">{label}</text>
              <text x={cx} y="66" textAnchor="middle" fontSize="18" fill="var(--text)">{val}</text>
            </g>
          ))}
          <g className={`${P}-hl`} style={at(3)}>
            <rect x="120" y="92" width="140" height="30" rx="8" fill="var(--primary)" />
            <text x="190" y="112" textAnchor="middle" fontSize="15" fill="var(--surface2)">Net 120</text>
          </g>
        </svg>
        <div className={`${P}-stack`}>
          {STEPS.map((s, k) => (
            <div key={k} className={`${P}-cap${k === 0 ? ` ${P}-first` : ''}`} style={at(k)}>{s}</div>
          ))}
        </div>
        <div className={`${P}-goal`}>Goal: one row per user with the net balance, including users with no transfers.</div>
      </div>
    </>
  )
}
