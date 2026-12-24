// Overview visual: Split a string at two cuts. Own wording; loops and stops under reduced motion.
const P = 'p1573'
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
  'The ones sit at positions 0, 3 and 6. Three ones split into three parts need one each.',
  'The first cut can fall in any of the 3 slots between the first and second one.',
  'The second cut can fall in any of the 3 slots between the second and third one.',
  'Multiply the choices: 3 x 3 = 9 ways. With no ones, the cuts are chosen from the gaps directly.',
]

const Cell = ({ x, y, s, label, w = 40 }) => (
  <g className={s === undefined ? `${P}-g` : `${P}-g ${P}-s${s}`}>
    <rect x={x} y={y} width={w} height="34" rx="6" />
    <text className={`${P}-t`} x={x + w / 2} y={y + 22}>{label}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 300 130" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Binary string with the ones marked and the two cut gaps shaded">
          <Cell x={20} y={30} label="1" s={0} />
          <Cell x={58} y={30} label="0" s={undefined} />
          <Cell x={96} y={30} label="0" s={undefined} />
          <Cell x={134} y={30} label="1" s={0} />
          <Cell x={172} y={30} label="0" s={undefined} />
          <Cell x={210} y={30} label="0" s={undefined} />
          <Cell x={248} y={30} label="1" s={0} />
          <rect className={`${P}-g ${P}-s1`} x="58" y="84" width="110" height="8" rx="4" />
          <rect className={`${P}-g ${P}-s2`} x="172" y="84" width="110" height="8" rx="4" />
          <g className={`${P}-g ${P}-s3`}>
            <rect x="90" y="100" width="120" height="24" rx="6" />
            <text className={`${P}-t`} x="150" y="116">3 x 3 = 9 ways</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: a product of the two gap counts, found from the positions of the ones.</div>
      </div>
    </>
  )
}
