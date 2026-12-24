// Overview visual: Minimum cost to connect points. Own wording; loops and stops under reduced motion.
const P = 'p1584'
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
  'Start the tree at P0. Every other point starts at an infinite distance from the tree.',
  'The nearest point outside the tree is P1, 2 away. Attach it with that edge.',
  'P2 is now 3 from the tree through P1 (it was 5 from P0). It is the nearest, so attach it.',
  'P3 is 3 from P1. Attach it. Total = 2 + 3 + 3 = 8.',
]

const Node = ({ x, y, s, label }) => (
  <g className={s === undefined ? `${P}-g` : `${P}-g ${P}-s${s}`}>
    <circle cx={x} cy={y} r="16" />
    <text className={`${P}-t`} x={x} y={y + 5}>{label}</text>
  </g>
)
const Edge = ({ x1, y1, x2, y2, s }) => (
  <line className={`${P}-e ${P}-s${s}`} x1={x1} y1={y1} x2={x2} y2={y2} />
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 240 150" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Four points joined by a growing tree; the picture is not to scale">
          <Edge x1={40} y1={110} x2={110} y2={110} s={1} />
          <Edge x1={110} y1={110} x2={110} y2={50} s={2} />
          <Edge x1={110} y1={110} x2={200} y2={110} s={3} />
          <Node x={40} y={110} s={0} label="P0" />
          <Node x={110} y={110} label="P1" />
          <Node x={110} y={50} label="P2" />
          <Node x={200} y={110} label="P3" />
          <text className={`${P}-t`} x="75" y="128">2</text>
          <text className={`${P}-t`} x="125" y="82">3</text>
          <text className={`${P}-t`} x="155" y="128">3</text>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: connect all points with the least total Manhattan distance, growing one tree one nearest point at a time.</div>
      </div>
    </>
  )
}
