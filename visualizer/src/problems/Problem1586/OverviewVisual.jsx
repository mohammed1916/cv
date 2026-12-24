// Overview visual: BST iterator cursor. Own wording; loops and stops under reduced motion.
const P = 'p1586'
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
.p1586-cur{animation:p1586-move 12s infinite}
@keyframes p1586-move{0%,24%{transform:translateX(0)}25%,49%{transform:translateX(40px)}50%,74%{transform:translateX(90px)}75%,100%{transform:translateX(40px)}}
@media (prefers-reduced-motion: reduce){.${P}-w *{animation:none!important}}`

const CAPS = [
  'The cursor starts before the smallest value, so there is nothing to step back to.',
  'next() moves the cursor onto 2, the smallest value in the tree.',
  'next() again moves onto 5. Now previous() has a value to return to.',
  'previous() moves the cursor back to 2. The values are always visited in sorted order.',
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
        <svg viewBox="0 0 300 90" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Sorted values in a row with a cursor that moves forward and back">
          {[2, 5, 8, 11].map((v, i) => <Cell key={i} x={60 + i * 50} y={50} label={v} />)}
          <g className={`${P}-cur`}>
            <line x1="40" y1="14" x2="40" y2="46" stroke="var(--primary)" strokeWidth="2" />
            <text className={`${P}-t`} x="40" y="10">cursor</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: walk the sorted values forward and backward with one cursor, answering hasNext and hasPrevious without rebuilding the list.</div>
      </div>
    </>
  )
}
