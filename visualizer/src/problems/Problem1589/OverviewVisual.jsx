// Overview visual: Maximum sum with request coverage. Own wording; loops and stops under reduced motion.
const P = 'p1589'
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
  'Request [0, 2] adds one to positions 0 to 2. The bar under the first three cells shows the range.',
  'Request [1, 4] adds one to positions 1 to 4, so positions 1 and 2 are now covered three times.',
  'Request [1, 2] adds one more to positions 1 and 2. Coverage becomes 1, 3, 3, 1, 1.',
  'Pair the largest values with the largest coverage: 5 x 3 + 4 x 3 + 3 + 2 + 1 = 33.',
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
        <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Values and request coverage counts with the best pairing highlighted">
          <Cell x={20} y={14} label="4" />
          <Cell x={70} y={14} label="1" />
          <Cell x={120} y={14} label="3" />
          <Cell x={170} y={14} label="2" />
          <Cell x={220} y={14} label="5" />
          <Cell x={20} y={60} label="1" s={undefined} />
          <Cell x={70} y={60} label="3" s={3} />
          <Cell x={120} y={60} label="3" s={3} />
          <Cell x={170} y={60} label="1" s={undefined} />
          <Cell x={220} y={60} label="1" s={undefined} />
          <rect className={`${P}-g ${P}-s0`} x="20" y="100" width="140" height="7" rx="3" />
          <rect className={`${P}-g ${P}-s1`} x="70" y="108" width="190" height="7" rx="3" />
          <rect className={`${P}-g ${P}-s2`} x="70" y="116" width="90" height="7" rx="3" />
          <g className={`${P}-g ${P}-s3`}>
            <rect x="90" y="126" width="120" height="22" rx="6" />
            <text className={`${P}-t`} x="150" y="141">max sum = 33</text>
          </g>
          <text className={`${P}-t`} x="0" y="36" style={{ textAnchor: 'start' }}>nums</text>
          <text className={`${P}-t`} x="0" y="82" style={{ textAnchor: 'start' }}>cover</text>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: build coverage counts with a difference array, then pair the largest values with the largest counts.</div>
      </div>
    </>
  )
}
