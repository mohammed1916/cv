// Overview visual: Count all possible routes. Own wording; loops and stops under reduced motion.
const P = 'p1575'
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
  'Start at city 0 with fuel 3. A state that already sits at the finish counts as one route.',
  'Travelling 0 to 1 spends fuel. Arriving at city 1 with the fuel left is a new state to count.',
  'Each state (city, fuel left) is worked out once and stored. Later visits reuse the stored number.',
  'Add the routes from the start that end at city 2. That total is the answer.',
]

const Node = ({ x, y, s, label }) => (
  <g className={s === undefined ? `${P}-g` : `${P}-g ${P}-s${s}`}>
    <circle cx={x} cy={y} r="18" />
    <text className={`${P}-t`} x={x} y={y + 5}>{label}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 300 140" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Three cities joined by roads with the route states highlighted in turn">
          <line className={`${P}-e`} x1="50" y1="70" x2="150" y2="30" />
          <line className={`${P}-e`} x1="150" y1="30" x2="250" y2="70" />
          <line className={`${P}-e`} x1="50" y1="70" x2="250" y2="70" />
          <Node x={50} y={70} s={0} label="0" />
          <Node x={150} y={30} s={1} label="1" />
          <Node x={250} y={70} s={2} label="2" />
          <g className={`${P}-g ${P}-s3`}>
            <rect x="60" y="106" width="180" height="26" rx="6" />
            <text className={`${P}-t`} x="150" y="123">routes from 0 to 2: total</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: count every route from start to finish, where cities may be revisited while fuel remains.</div>
      </div>
    </>
  )
}
