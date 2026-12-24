// Overview visual: Special positions in a binary matrix. Own wording; loops and stops under reduced motion.
const P = 'p1582'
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
  'Row tallies: each row holds one 1, so every row sum is 1.',
  'Column tallies: each column also holds one 1, so every column sum is 1.',
  'Cell (1,1) holds a 1 whose row and column sums are both 1: it is special.',
  'Cells (2,3) and (3,2) are the other special cells. Total special = 3.',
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
        <svg viewBox="0 0 260 165" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Binary matrix with row and column tallies and the special ones marked">
          <Cell x={20} y={20} label="1" s={2} w={40} />
          <Cell x={66} y={20} label="0" s={undefined} w={40} />
          <Cell x={112} y={20} label="0" s={undefined} w={40} />
          <Cell x={20} y={56} label="0" s={undefined} w={40} />
          <Cell x={66} y={56} label="0" s={undefined} w={40} />
          <Cell x={112} y={56} label="1" s={3} w={40} />
          <Cell x={20} y={92} label="0" s={undefined} w={40} />
          <Cell x={66} y={92} label="1" s={3} w={40} />
          <Cell x={112} y={92} label="0" s={undefined} w={40} />
          <g className={`${P}-g ${P}-s0`}><rect x="180" y="20" width="60" height="30" rx="6" /><text className={`${P}-t`} x="210" y="39">row 1: 1</text></g>
          <g className={`${P}-g ${P}-s0`}><rect x="180" y="56" width="60" height="30" rx="6" /><text className={`${P}-t`} x="210" y="75">row 2: 1</text></g>
          <g className={`${P}-g ${P}-s0`}><rect x="180" y="92" width="60" height="30" rx="6" /><text className={`${P}-t`} x="210" y="111">row 3: 1</text></g>
          <g className={`${P}-g ${P}-s1`}><rect x="20" y="130" width="40" height="24" rx="6" /><text className={`${P}-t`} x="40" y="146">1: 1</text></g>
          <g className={`${P}-g ${P}-s1`}><rect x="66" y="130" width="40" height="24" rx="6" /><text className={`${P}-t`} x="86" y="146">2: 1</text></g>
          <g className={`${P}-g ${P}-s1`}><rect x="112" y="130" width="40" height="24" rx="6" /><text className={`${P}-t`} x="132" y="146">3: 1</text></g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: count the ones that are alone in both their row and their column.</div>
      </div>
    </>
  )
}
