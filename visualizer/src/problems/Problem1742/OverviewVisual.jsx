const css = `
.ov1742-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1742-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1742-st { opacity: 0; animation: ov1742-fade 12s linear infinite; }
.ov1742-st1 { animation-delay: 3s; }
.ov1742-st2 { animation-delay: 6s; }
.ov1742-st3 { animation-delay: 9s; }
@keyframes ov1742-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1742-b { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1742-hit { fill: var(--primary); fill-opacity: .4; stroke: var(--primary); stroke-width: 1.6; }
.ov1742-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1742-lb { fill: var(--text-dim); font: 600 10px system-ui, sans-serif; text-anchor: middle; }
.ov1742-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1742-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1742-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1742-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1742-st { animation: none; opacity: 0; }
  .ov1742-st3 { opacity: 1; }
}
`

// Balls 1 to 10. A ball goes in the box whose number is its digit sum. Ball 10 has digit sum 1, like ball 1.
const balls = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const ds = n => String(n).split('').reduce((s, d) => s + Number(d), 0)
const Balls = ({ cls = () => 'ov1742-b', upto = 10 }) => balls.slice(0, upto).map((n, i) => (
  <g key={n}>
    <circle className={cls(n)} cx={22 + i * 29} cy={36} r={12} />
    <text className="ov1742-tx" x={22 + i * 29} y={36}>{n}</text>
    <text className="ov1742-lb" x={22 + i * 29} y={62}>{`s${ds(n)}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1742-root" role="img" aria-label="Each ball goes in the box named by its digit sum. Count balls per box and report the largest count.">
      <style>{css}</style>
      <svg viewBox="0 0 320 150" aria-hidden="true">
        <g className="ov1742-st ov1742-st0">
          <Balls />
          <text className="ov1742-cap" x={160} y={96}>Balls 1 to 10. s = digit sum, which names the box.</text>
          <text className="ov1742-cap" x={160} y={114}>Ball 10 has digit sum 1, same as ball 1.</text>
        </g>
        <g className="ov1742-st ov1742-st1">
          <Balls cls={n => (n === 1 || n === 10 ? 'ov1742-hit' : 'ov1742-b')} />
          <text className="ov1742-cap" x={160} y={96}>Box 1 gets balls 1 and 10: 2 balls.</text>
        </g>
        <g className="ov1742-st ov1742-st2">
          <Balls cls={n => (n >= 2 && n <= 9 ? 'ov1742-b' : 'ov1742-hit')} />
          <text className="ov1742-cap" x={160} y={96}>Every other box holds one ball.</text>
        </g>
        <g className="ov1742-st ov1742-st3">
          <text className="ov1742-big" x={160} y={96}>largest box = 2</text>
          <text className="ov1742-cap" x={160} y={120}>Goal: the greatest number of balls in any one box.</text>
        </g>
      </svg>
      <p className="ov1742-goal"><b>Goal:</b> the maximum count of numbered balls sharing one digit-sum box, for balls in a range.</p>
    </div>
  )
}
