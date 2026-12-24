// Overview visual: sparse dot product. Own wording; loops and stops under reduced motion.
const P = 'p1570'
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
.${P}-t{fill:var(--text);font-family:monospace;font-size:13px;text-anchor:middle}
.${P}-caps{display:grid}
.${P}-cap{grid-area:1/1;opacity:0;text-align:center;min-height:18px}
.${P}-c0{opacity:1}
.${P}-goal{color:var(--text-dim);font-size:12px;text-align:center}
@media (prefers-reduced-motion: reduce){.${P}-w *{animation:none!important}}`

const CAPS = [
  'Store the nonzero entries of a. Positions 1 and 3 hold 2 and 3, so only they are kept.',
  'Scan b. Positions 0 and 4 are nonzero in b, but a has nothing stored there, so they add nothing.',
  'Position 1 is stored in a and nonzero in b: add 2 x 4 = 8 to the total.',
  'Position 3 is zero in b, so the stored 3 is never multiplied. The total stays 8.',
]

const Cell = ({ x, y, s, label }) => (
  <g className={s === undefined ? `${P}-g` : `${P}-g ${P}-s${s}`}>
    <rect x={x} y={y} width="40" height="34" rx="6" />
    <text className={`${P}-t`} x={x + 20} y={y + 22}>{label}</text>
  </g>
)

const a = [0, 2, 0, 3, 0]
const b = [7, 4, 0, 0, 5]
const aStep = { 1: 0, 3: 0 }
const bStep = { 0: 1, 4: 1, 1: 2, 3: 3 }

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Two sparse vectors with matching nonzero positions multiplied">
          <text className={`${P}-t`} x="12" y="42">a</text>
          <text className={`${P}-t`} x="12" y="102">b</text>
          {a.map((v, i) => <Cell key={`a${i}`} x={30 + i * 52} y={20} label={v} s={aStep[i]} />)}
          {b.map((v, i) => <Cell key={`b${i}`} x={30 + i * 52} y={80} label={v} s={bStep[i]} />)}
          <text className={`${P}-t`} x="150" y="140">store = {'{1: 2, 3: 3}'}</text>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: add a[i] x b[i] only where both entries are nonzero, and return the total.</div>
      </div>
    </>
  )
}
