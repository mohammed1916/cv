const css = `
.ov1673-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1673-root svg { width: 100%; max-width: 460px; height: auto; overflow: visible; }
.ov1673-st { opacity: 0; animation: ov1673-fade 12s linear infinite; }
.ov1673-st1 { animation-delay: 3s; }
.ov1673-st2 { animation-delay: 6s; }
.ov1673-st3 { animation-delay: 9s; }
@keyframes ov1673-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1673-cell { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1673-now { fill: var(--primary); fill-opacity: .3; stroke: var(--primary); stroke-width: 1.8; }
.ov1673-pop { fill: none; stroke: var(--border); stroke-dasharray: 4 3; opacity: .7; }
.ov1673-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1673-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1673-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1673-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1673-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1673-st { animation: none; opacity: 0; }
  .ov1673-st3 { opacity: 1; }
}
`

// values = [3, 5, 2, 6], k = 2. The stack keeps the candidate subsequence.
const values = [3, 5, 2, 6]
const Seq = ({ cur = -1, gone = [] }) => values.map((v, i) => (
  <g key={i}>
    <rect className={i === cur ? 'ov1673-now' : gone.includes(i) ? 'ov1673-pop' : 'ov1673-cell'} x={18 + i * 66} y={20} width={50} height={36} rx={6} />
    <text className="ov1673-tx" x={43 + i * 66} y={38}>{v}</text>
    <text className="ov1673-lb" x={43 + i * 66} y={70}>{i}</text>
  </g>
))
const Stack = ({ items, y = 110 }) => items.map((v, i) => (
  <g key={i}>
    <rect className="ov1673-now" x={18 + i * 50} y={y} width={42} height={30} rx={5} />
    <text className="ov1673-tx" x={39 + i * 50} y={y + 15}>{v}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1673-root" role="img" aria-label="Scan values left to right, popping larger stacked values while enough values remain, until k values are kept.">
      <style>{css}</style>
      <svg viewBox="0 0 330 200" aria-hidden="true">
        <text className="ov1673-lb" x={18} y={100}>stack, bottom to top</text>
        <g className="ov1673-st ov1673-st0">
          <Seq />
          <text className="ov1673-cap" x={165} y={150}>Pick k = 2 values, in order, as small as possible.</text>
          <text className="ov1673-cap" x={165} y={170}>Stack starts empty.</text>
        </g>
        <g className="ov1673-st ov1673-st1">
          <Seq cur={1} />
          <Stack items={[3, 5]} />
          <text className="ov1673-cap" x={165} y={160}>Push 3, then 5. The stack holds k = 2 values.</text>
        </g>
        <g className="ov1673-st ov1673-st2">
          <Seq cur={2} gone={[1]} />
          <Stack items={[]} />
          <text className="ov1673-cap" x={165} y={160}>Read 2. Pop 5 and 3: both are larger, and 2 values remain.</text>
          <text className="ov1673-cap" x={165} y={178}>Stack is empty, so push 2.</text>
        </g>
        <g className="ov1673-st ov1673-st3">
          <Seq cur={3} />
          <Stack items={[2, 6]} />
          <text className="ov1673-cap" x={165} y={160}>Push 6. Result [2, 6]: smallest sequence of length 2.</text>
          <text className="ov1673-cap" x={165} y={178}>Goal: the stack holds exactly k values, smallest first.</text>
        </g>
      </svg>
      <p className="ov1673-goal"><b>Goal:</b> choose k values in their original order so the result is lexicographically smallest.</p>
    </div>
  )
}
