// Overview visual: Count unhappy friends. Own wording; loops and stops under reduced motion.
const P = 'p1583'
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

@media (prefers-reduced-motion: reduce){.${P}-w *{animation:none!important}}`

const CAPS = [
  'Partners are 0 with 1 and 2 with 3. Each partnership is a fixed pair.',
  'Friend 0 ranks 2 above their partner 1, so 0 would like to switch to 2.',
  'Friend 2 ranks 0 above their partner 3, so 2 would also switch. Both are unhappy.',
  'Friends 0 and 2 are the unhappy ones in this example, so the count is 2.',
]

const Edge = ({ x1, y1, x2, y2, s }) => (
  <line className={`${P}-e ${P}-s${s}`} x1={x1} y1={y1} x2={x2} y2={y2} />
)
const Node = ({ x, y, label }) => (
  <g className={`${P}-g`}>
    <circle cx={x} cy={y} r="16" />
    <text className={`${P}-t`} x={x} y={y + 5}>{label}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 260 150" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Two couples with arrows showing who would like to switch">
          <Edge x1={40} y1={56} x2={40} y2={104} s={0} />
          <Edge x1={220} y1={56} x2={220} y2={104} s={0} />
          <Edge x1={60} y1={32} x2={200} y2={32} s={1} />
          <Edge x1={200} y1={48} x2={60} y2={48} s={2} />
          <Node x={40} y={40} label="0" />
          <Node x={40} y={120} label="1" />
          <Node x={220} y={40} label="2" />
          <Node x={220} y={120} label="3" />
          <text className={`${P}-t`} x="130" y="24">0 wants 2</text>
          <text className={`${P}-t`} x="130" y="68">2 wants 0</text>
          <g className={`${P}-g ${P}-s3`}>
            <rect x="50" y="134" width="160" height="16" rx="5" />
            <text className={`${P}-t`} x="130" y="146">unhappy friends: 0 and 2 = 2</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: count friends who would rather switch to someone who also prefers them over their own partner.</div>
      </div>
    </>
  )
}
