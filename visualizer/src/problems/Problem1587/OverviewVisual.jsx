// Overview visual: Account totals above a threshold. Own wording; loops and stops under reduced motion.
const P = 'p1587'
const ON = 'fill:color-mix(in srgb,var(--primary) 24%,var(--surface2));stroke:var(--primary)'
const OFF = 'fill:var(--surface2);stroke:var(--border)'
const KF = [0, 1, 2, 3].map(k => {
  const a = k * 25
  const b = a + 25
  return `@keyframes ${P}-on${k}{0%,${a}%{${a === 0 ? ON : OFF}}${a + 1}%,${b - 1}%{${ON}}${b}%,100%{${OFF}}}`
    + `@keyframes ${P}-cap${k}{0%,${a}%{opacity:${a === 0 ? 1 : 0}}${a + 1}%,${b - 1}%{opacity:1}${b}%,100%{opacity:0}}`
    + `.${P}-s${k}{animation:${P}-on${k} 12s infinite}.${P}-c${k}{animation:${P}-cap${k} 12s infinite}`
}).join('')
const CSS = `${KF}
.${P}-w{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;color:var(--text);font-size:13px}
.${P}-g{fill:var(--surface2);stroke:var(--border);stroke-width:1.5}
.${P}-e{stroke:var(--border);stroke-width:2}
.${P}-t{fill:var(--text);font-family:monospace;font-size:13px;text-anchor:middle}
.${P}-caps{display:grid}
.${P}-cap{grid-area:1/1;opacity:0;text-align:center;min-height:18px}
.${P}-c0{opacity:1}
.${P}-goal{color:var(--text-dim);font-size:12px;text-align:center}
.p1587-bar{transform-box:fill-box;transform-origin:left center;fill:var(--surface2);stroke:var(--border)}
.p1587-a{animation:p1587-grow 12s infinite}
.p1587-b{animation:p1587-grow 12s infinite}
@keyframes p1587-grow{0%,50%{transform:scaleX(0)}75%,100%{transform:scaleX(1)}}
@media (prefers-reduced-motion: reduce){.${P}-w *{animation:none!important}}`

const CAPS = [
  'Load the users: Alice and Bob. Their names label the rows.',
  'Attach each transaction to its owner. Deposits add to the balance and withdrawals subtract.',
  'Sum each account: Alice totals 12000 and Bob 5000.',
  'Keep totals strictly above 10000. Only Alice qualifies, so she is the one reported.',
]


export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 300 140" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Bars for two account totals drawn against a threshold line">
          <g className={`${P}-g ${P}-s0`}><rect x="8" y="34" width="60" height="24" rx="5" /><text className={`${P}-t`} x="38" y="50">Alice</text></g>
          <g className={`${P}-g ${P}-s0`}><rect x="8" y="84" width="60" height="24" rx="5" /><text className={`${P}-t`} x="38" y="100">Bob</text></g>
          <g className={`${P}-g ${P}-s1`}><rect x="100" y="10" width="160" height="18" rx="5" /><text className={`${P}-t`} x="180" y="23">+13000 Alice, -1000 Alice, +5000 Bob</text></g>
          <rect x="100" y="34" width="120" height="24" rx="4" className={`${P}-bar ${P}-a`} />
          <rect x="100" y="84" width="50" height="24" rx="4" className={`${P}-bar ${P}-b`} />
          <line x1="200" y1="30" x2="200" y2="112" stroke="var(--text-dim)" strokeDasharray="4 3" />
          <text className={`${P}-t`} x="200" y="130">threshold 10000</text>
          <g className={`${P}-g ${P}-s3`}><rect x="100" y="34" width="120" height="24" rx="4" fill="none" /></g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: report each user with a balance strictly above 10000, with the summed balance.</div>
      </div>
    </>
  )
}
