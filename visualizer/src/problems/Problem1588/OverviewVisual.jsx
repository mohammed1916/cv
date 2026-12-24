// Overview visual: Sum of odd-length subarrays. Own wording; loops and stops under reduced motion.
const P = 'p1588'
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
  'Pick the element 2 at index 2. Count the odd-length subarrays that contain it.',
  'The subarray can start at index 0, 1 or 2: three choices on the left.',
  'It can end at index 2, 3 or 4: three choices on the right.',
  'Only some pairs give an odd length. Here 5 subarrays contain it, so the element adds 2 x 5 = 10.',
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
        <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Array with one element selected and its start and end choices shaded">
          <Cell x={20} y={30} label="1" s={undefined} />
          <Cell x={70} y={30} label="4" s={undefined} />
          <Cell x={120} y={30} label="2" s={0} />
          <Cell x={170} y={30} label="5" s={undefined} />
          <Cell x={220} y={30} label="3" s={undefined} />
          <rect className={`${P}-g ${P}-s1`} x="20" y="72" width="140" height="8" rx="4" />
          <rect className={`${P}-g ${P}-s2`} x="120" y="84" width="140" height="8" rx="4" />
          <text className={`${P}-t`} x="90" y="100">starts: 0, 1, 2</text>
          <text className={`${P}-t`} x="190" y="112">ends: 2, 3, 4</text>
          <g className={`${P}-g ${P}-s3`}>
            <rect x="70" y="122" width="160" height="22" rx="6" />
            <text className={`${P}-t`} x="150" y="137">+ 2 x 5 = 10 added</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: add each value times the number of odd-length subarrays that cover it, which avoids listing every subarray.</div>
      </div>
    </>
  )
}
