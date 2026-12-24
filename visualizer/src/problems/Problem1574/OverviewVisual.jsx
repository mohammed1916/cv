// Overview visual: Shortest subarray to remove. Own wording; loops and stops under reduced motion.
const P = 'p1574'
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
  'The sorted prefix 4, 6, 9 never decreases, so the left part can stay.',
  'From the right, only 7 stays: 8 sits just before it and is larger than 7.',
  'Keep prefix 6 and suffix 7. Since 6 is at most 7, the gap between them can be removed.',
  'Remove the middle four values 9, 2, 3, 8. The shortest removal has length 4.',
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
        <svg viewBox="0 0 300 130" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Array with sorted prefix, removed middle and sorted suffix">
          <Cell x={20} y={30} label="4" s={0} />
          <Cell x={58} y={30} label="6" s={0} />
          <Cell x={96} y={30} label="9" s={undefined} />
          <Cell x={134} y={30} label="2" s={undefined} />
          <Cell x={172} y={30} label="3" s={undefined} />
          <Cell x={210} y={30} label="8" s={undefined} />
          <Cell x={248} y={30} label="7" s={1} />
          <rect className={`${P}-g ${P}-s2`} x="20" y="96" width="262" height="24" rx="6" />
          <text className={`${P}-t`} x="150" y="112">keep 6 (prefix) and 7 (suffix): 6 &lt;= 7</text>
          <rect className={`${P}-e ${P}-s3`} x="98" y="22" width="152" height="46" rx="6" />
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: the shortest middle segment whose removal joins a sorted prefix to a sorted suffix.</div>
      </div>
    </>
  )
}
