// Overview visual: Boxes into a warehouse from both ends. Own wording; loops and stops under reduced motion.
const P = 'p1580'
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
  'Each room has a ceiling. Boxes may enter from either end, so each room is a bar of its height.',
  'From the left, a room is limited by the lowest ceiling so far: 3 and 3 for the first two rooms.',
  'From the right, the limits are 2, 2, 2 and 4. Only the room at the end can be tall.',
  'Effective height = best of the two sides: 3, 3, 2, 4. Place each sorted box in the lowest room that takes it.',
]

const Bar = ({ x, h, s, eff }) => (
  <g className={`${P}-g ${P}-s${s}`}>
    <rect x={x} y={120 - h * 16} width="44" height={h * 16} rx="4" />
    <text className={`${P}-t`} x={x + 22} y="136">h {h}</text>
    <text className={`${P}-t`} x={x + 22} y="152">eff {eff}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 260 160" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Warehouse rooms drawn as bars whose heights are the effective ceilings">
          <line x1="10" y1="120" x2="260" y2="120" stroke="var(--border)" />
          <Bar x={20} h={3} s={1} eff={3} />
          <Bar x={80} h={5} s={1} eff={3} />
          <Bar x={140} h={2} s={2} eff={2} />
          <Bar x={200} h={4} s={2} eff={4} />
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: count boxes placed, where each room takes at most one box and each box must fit under the ceilings on its way in.</div>
      </div>
    </>
  )
}
