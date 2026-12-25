const css = `
.ov1700-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1700-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1700-st { opacity: 0; animation: ov1700-fade 12s linear infinite; }
.ov1700-st1 { animation-delay: 3s; }
.ov1700-st2 { animation-delay: 6s; }
.ov1700-st3 { animation-delay: 9s; }
@keyframes ov1700-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1700-stu { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1700-want { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.5; }
.ov1700-gone { fill: none; stroke: var(--border); stroke-dasharray: 3 3; }
.ov1700-sw { fill: var(--surface2); stroke: var(--text-dim); stroke-width: 1.2; }
.ov1700-top { fill: var(--primary); fill-opacity: .45; stroke: var(--primary); stroke-width: 2; }
.ov1700-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1700-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1700-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1700-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1700-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1700-st { animation: none; opacity: 0; }
  .ov1700-st3 { opacity: 1; }
}
`

// students = [1, 1, 1, 0] (1 = likes square, 0 = likes round). sandwiches = [0, 1, 1, 0] (top first).
const students = [1, 1, 1, 0]
const sandwiches = [0, 1, 1, 0]
const Queue = ({ gone = [] }) => students.map((s, i) => (
  <g key={i}>
    <circle className={gone.includes(i) ? 'ov1700-gone' : s === 1 ? 'ov1700-want' : 'ov1700-stu'} cx={34 + i * 50} cy={40} r={17} />
    <text className="ov1700-tx" x={34 + i * 50} y={40}>{s === 1 ? 'sq' : 'rd'}</text>
  </g>
))
const Stack = ({ left, top = true }) => (
  <g>
    {sandwiches.slice(left).map((s, k) => (
      <g key={k}>
        <rect className={top && k === 0 ? 'ov1700-top' : 'ov1700-sw'} x={236} y={96 - k * 12} width={60} height={10} rx={3} />
      </g>
    ))}
    <text className="ov1700-lb" x={266} y={130}>sandwich pile</text>
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1700-root" role="img" aria-label="Students in a queue take the top sandwich only if it matches their preference; if nobody wants the top sandwich, the rest are stuck.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1700-st ov1700-st0">
          <Queue />
          <Stack left={0} />
          <text className="ov1700-cap" x={130} y={150}>Students take the front when it is their sandwich.</text>
        </g>
        <g className="ov1700-st ov1700-st1">
          <Queue gone={[3]} />
          <Stack left={1} />
          <text className="ov1700-cap" x={130} y={150}>Top is round: the round-lover at the back takes it.</text>
        </g>
        <g className="ov1700-st ov1700-st2">
          <Queue gone={[0, 1, 3]} />
          <Stack left={3} />
          <text className="ov1700-cap" x={130} y={150}>The two squares go to the square-lovers in front.</text>
        </g>
        <g className="ov1700-st ov1700-st3">
          <Queue gone={[0, 1, 3]} />
          <Stack left={3} />
          <text className="ov1700-cap" x={130} y={150}>Top is round, but the last student wants square. Stuck: 1.</text>
        </g>
      </svg>
      <p className="ov1700-goal"><b>Goal:</b> count students who never reach a sandwich they like before the sandwiches run out.</p>
    </div>
  )
}
