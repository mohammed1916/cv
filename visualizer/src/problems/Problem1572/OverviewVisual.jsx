// Overview visual: Matrix diagonal sum. Own wording; loops and stops under reduced motion.
const P = 'p1572'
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
  'Main diagonal: row equals column. The corners 2 and 8 are added first.',
  'Anti-diagonal: column = n - 1 - row. The corners 4 and 3 are added next.',
  'The centre 5 lies on both diagonals, so it is counted once, not twice.',
  'Total: 2 + 8 + 4 + 3 + 5 = 22.',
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
        <svg viewBox="0 0 300 172" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="3 by 3 grid with the two diagonals highlighted in turn">
          <Cell x={40} y={20} label="2" s={0} />
          <Cell x={96} y={20} label="9" s={undefined} />
          <Cell x={152} y={20} label="4" s={1} />
          <Cell x={40} y={60} label="7" s={undefined} />
          <Cell x={96} y={60} label="5" s={2} />
          <Cell x={152} y={60} label="1" s={undefined} />
          <Cell x={40} y={100} label="3" s={1} />
          <Cell x={96} y={100} label="6" s={undefined} />
          <Cell x={152} y={100} label="8" s={0} />
          <g className={`${P}-g ${P}-s3`}>
            <rect x="40" y="140" width="200" height="26" rx="6" />
            <text className={`${P}-t`} x="140" y="157">diagonal total = 22</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: add every diagonal cell exactly once; the shared centre is skipped on the second pass.</div>
      </div>
    </>
  )
}
