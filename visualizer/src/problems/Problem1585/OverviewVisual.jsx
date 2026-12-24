// Overview visual: Transform with substring sorts. Own wording; loops and stops under reduced motion.
const P = 'p1585'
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
  'Target t starts with 1. In s the 1 sits at index 1, so it must move left past the 3 in front of it.',
  'Sorting the substring 3 1 gives 1 3. A substring sort can only move a digit left past larger digits.',
  'Digits 4 and 2 already match t in order, so the rest of s needs no change.',
  'After the one sort, s reads 1 3 4 2, equal to t. The string is transformable.',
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
        <svg viewBox="0 0 240 140" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Source digits and target digits lined up, with the sorted segment highlighted">
          <Cell x={40} y={20} label="3" s={1} />
          <Cell x={92} y={20} label="1" s={1} />
          <Cell x={144} y={20} label="4" s={2} />
          <Cell x={196} y={20} label="2" s={2} />
          <Cell x={40} y={96} label="1" s={3} />
          <Cell x={92} y={96} label="3" s={3} />
          <Cell x={144} y={96} label="4" s={3} />
          <Cell x={196} y={96} label="2" s={3} />
          <text className={`${P}-t`} x="16" y="42">s</text>
          <text className={`${P}-t`} x="16" y="118">t</text>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: decide whether one string can become another through substring sorts, by checking that no digit must pass a smaller one.</div>
      </div>
    </>
  )
}
