// Overview visual: Squares equal to pair products. Own wording; loops and stops under reduced motion.
const P = 'p1577'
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
  'Store every product of two entries of list B, each with a count: 2 x 4 = 8, 2 x 8 = 16, 4 x 8 = 32.',
  'Square the value 4 from list A: 4 x 4 = 16. This is the number to look for.',
  'Look 16 up in the table. It has count 1 (from 2 x 8), so one way is found.',
  'Add the counts: ways = 1. Other squares do not appear in the table.',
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
        <svg viewBox="0 0 310 160" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Hash table of pair products with a square looked up in it">
          <text className={`${P}-t`} x="45" y="18">list A: 4</text>
          <text className={`${P}-t`} x="205" y="18">pair products of list B</text>
          <Cell x={130} y={28} w={50} label="8" s={0} />
          <Cell x={190} y={28} w={50} label="16" s={2} />
          <Cell x={250} y={28} w={50} label="32" s={0} />
          <Cell x={20} y={28} w={50} label="4" s={1} />
          <g className={`${P}-g ${P}-s1`}>
            <rect x="20" y="80" width="50" height="30" rx="6" />
            <text className={`${P}-t`} x="45" y="100">16</text>
          </g>
          <g className={`${P}-g ${P}-s3`}>
            <rect x="100" y="120" width="120" height="24" rx="6" />
            <text className={`${P}-t`} x="160" y="136">ways = 1</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: for each square, find how many stored pairs give that product in constant time per lookup.</div>
      </div>
    </>
  )
}
