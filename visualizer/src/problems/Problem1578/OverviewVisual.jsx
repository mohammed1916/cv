// Overview visual: Rope with coloured balloons. Own wording; loops and stops under reduced motion.
const P = 'p1578'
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
  'Run of a: costs 3 and 5. Keep the costlier balloon (5) and plan to remove the 3.',
  'Remove the cheaper balloon of the a run. Its cost of 3 is paid.',
  'Run of b: costs 2, 4 and 6. Keep 6 and remove the 2 and 4, paying 2 + 4 = 6.',
  'Total removal time = 3 + 6 = 9, the least possible for this rope.',
]

const Ball = ({ x, s, colour, cost }) => (
  <g className={s === undefined ? `${P}-g` : `${P}-g ${P}-s${s}`}>
    <circle cx={x} cy={40} r="18" />
    <text className={`${P}-t`} x={x} y={45}>{colour}</text>
    <text className={`${P}-t`} x={x} y={84}>{cost}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 290 140" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Row of coloured balloons with costs and the removed ones marked">
          <Ball x={40} s={0} colour="a" cost="3" />
          <Ball x={90} s={1} colour="a" cost="5" />
          <Ball x={140} s={2} colour="b" cost="2" />
          <Ball x={190} s={2} colour="b" cost="4" />
          <Ball x={240} s={2} colour="b" cost="6" />
          <g className={`${P}-g ${P}-s3`}>
            <rect x="60" y="104" width="180" height="26" rx="6" />
            <text className={`${P}-t`} x="150" y="121">removal: 3 + (2 + 4) = 9</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: remove balloons so no two neighbours share a colour, paying the least total cost.</div>
      </div>
    </>
  )
}
