// Overview visual: Replace question marks. Own wording; loops and stops under reduced motion.
const P = 'p1576'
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
@keyframes p1576-g1{0%,25%{opacity:1}26%,100%{opacity:0}}
@keyframes p1576-c1{0%,25%{opacity:0}26%,100%{opacity:1}}
@keyframes p1576-g2{0%,50%{opacity:1}51%,100%{opacity:0}}
@keyframes p1576-c2{0%,50%{opacity:0}51%,100%{opacity:1}}
.p1576-q1{opacity:0;animation:p1576-g1 12s infinite}
.p1576-q2{opacity:0;animation:p1576-g2 12s infinite}
.p1576-l1{animation:p1576-c1 12s infinite}
.p1576-l2{animation:p1576-c2 12s infinite}
@media (prefers-reduced-motion: reduce){.${P}-w *{animation:none!important}}`

const CAPS = [
  'Cell 1 is a question mark. Its left neighbour is a, so pick the first letter that differs from it: b.',
  'Cell 2 is a question mark between b and b. It must differ from both, so pick a.',
  'Result a b a b: no two neighbours match.',
  'Every question mark is filled and the fixed letters never change.',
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
        <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Four cells with question marks filled in from left to right">
          <Cell x={40} y={30} label="a" />
          <Cell x={90} y={30} label="" s={0} />
          <text className={`${P}-t ${P}-q1`} x="110" y="52">?</text>
          <text className={`${P}-t ${P}-l1`} x="110" y="52">b</text>
          <Cell x={140} y={30} label="" s={1} />
          <text className={`${P}-t ${P}-q2`} x="160" y="52">?</text>
          <text className={`${P}-t ${P}-l2`} x="160" y="52">a</text>
          <Cell x={190} y={30} label="b" />
          <g className={`${P}-g ${P}-s2`}>
            <rect x="40" y="80" width="190" height="26" rx="6" />
            <text className={`${P}-t`} x="135" y="97">a b a b: no repeats</text>
          </g>
          <g className={`${P}-g ${P}-s3`}>
            <rect x="40" y="114" width="190" height="24" rx="6" />
            <text className={`${P}-t`} x="135" y="130">each neighbour pair differs</text>
          </g>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: fill each question mark so that no two neighbouring characters are equal.</div>
      </div>
    </>
  )
}
