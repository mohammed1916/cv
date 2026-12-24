// Overview visual: Remove redundant edges. Own wording; loops and stops under reduced motion.
const P = 'p1579'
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
  'Shared edges come first. Keep 1 to 2, since both Alice and Bob can use it.',
  "Alice's private edge 1 to 3 joins a group she has not reached yet, so keep it.",
  "Alice's private edge 2 to 3 is redundant: 2 and 3 are already joined for her. Remove it.",
  'Bob needs 3 to 4 to reach node 4, so keep it. One edge is removed in total.',
]

const Edge = ({ x1, y1, x2, y2, s }) => (
  <line className={`${P}-e ${P}-s${s}`} x1={x1} y1={y1} x2={x2} y2={y2} />
)
const Node = ({ x, y, label }) => (
  <g className={`${P}-g`}>
    <circle cx={x} cy={y} r="16" />
    <text className={`${P}-t`} x={x} y={y + 5}>{label}</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <>
      <style>{CSS}</style>
      <div className={`${P}-w`}>
        <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 420 }} role="img" aria-label="Four nodes with shared and private edges; redundant edges are removed">
          <Edge x1={58} y1={40} x2={132} y2={40} s={0} />
          <Edge x1={40} y1={56} x2={135} y2={104} s={1} />
          <Edge x1={150} y1={56} x2={150} y2={94} s={2} />
          <Edge x1={166} y1={108} x2={244} y2={82} s={3} />
          <Node x={40} y={40} label="1" />
          <Node x={150} y={40} label="2" />
          <Node x={150} y={110} label="3" />
          <Node x={260} y={75} label="4" />
          <text className={`${P}-t`} x="95" y="30">shared</text>
          <text className={`${P}-t`} x="70" y="82">Alice</text>
          <text className={`${P}-t`} x="172" y="75">Alice</text>
          <text className={`${P}-t`} x="210" y="110">Bob</text>
        </svg>
        <div className={`${P}-caps`}>
          {CAPS.map((text, k) => <div key={k} className={`${P}-cap ${P}-c${k}`}>{text}</div>)}
        </div>
        <div className={`${P}-goal`}>Goal: keep as few edges as possible while both Alice and Bob can still reach every node.</div>
      </div>
    </>
  )
}
