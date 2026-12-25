const css = `
.ov1732-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1732-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1732-st { opacity: 0; animation: ov1732-fade 12s linear infinite; }
.ov1732-st1 { animation-delay: 3s; }
.ov1732-st2 { animation-delay: 6s; }
.ov1732-st3 { animation-delay: 9s; }
@keyframes ov1732-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1732-axis { stroke: var(--border); stroke-width: 1.2; }
.ov1732-bar { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1732-up { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1; }
.ov1732-down { fill: var(--text-dim); fill-opacity: .3; stroke: var(--text-dim); stroke-width: 1; }
.ov1732-top { fill: var(--primary); fill-opacity: .7; stroke: var(--primary); stroke-width: 1.8; }
.ov1732-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; }
.ov1732-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1732-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1732-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1732-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1732-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1732-st { animation: none; opacity: 0; }
  .ov1732-st3 { opacity: 1; }
}
`

// gain = [-5, 1, 5, 0, -7]. Altitude starts at 0 and adds each gain; track the highest altitude reached.
// Altitudes: 0, -5, -4, 1, 1, -6.
const gains = [-5, 1, 5, 0, -7]
const alts = [0, -5, -4, 1, 1, -6]
const ZERO = 110
const SC = 7
const X = i => 36 + i * 50
const Chart = ({ upto = 0, top = -1 }) => (
  <g>
    <line className="ov1732-axis" x1={20} y1={ZERO} x2={310} y2={ZERO} />
    {alts.slice(0, upto + 1).map((a, i) => {
      const h = Math.abs(a) * SC
      const y = a >= 0 ? ZERO - h : ZERO
      const cls = i === top ? 'ov1732-top' : a >= 0 ? 'ov1732-up' : 'ov1732-down'
      return (
        <g key={i}>
          <rect className={cls} x={X(i) - 14} y={y} width={28} height={Math.max(h, 2)} rx={3} />
          <text className="ov1732-lb" x={X(i)} y={a >= 0 ? y - 6 : y + h + 12}>{a}</text>
        </g>
      )
    })}
    {gains.slice(0, Math.max(upto, 0)).map((g, i) => (
      <text key={i} className="ov1732-lb" x={(X(i) + X(i + 1)) / 2} y={148}>{`${g > 0 ? '+' : ''}${g}`}</text>
    ))}
  </g>
)

export default function OverviewVisual() {
  return (
    <div className="ov1732-root" role="img" aria-label="Walk the gains, adding each to the current altitude from zero, and keep the highest altitude seen.">
      <style>{css}</style>
      <svg viewBox="0 0 320 170" aria-hidden="true">
        <g className="ov1732-st ov1732-st0">
          <Chart upto={0} top={0} />
          <text className="ov1732-cap" x={160} y={24}>Start at altitude 0. Gains: -5, +1, +5, 0, -7.</text>
        </g>
        <g className="ov1732-st ov1732-st1">
          <Chart upto={2} top={0} />
          <text className="ov1732-cap" x={160} y={24}>After -5 and +1 the altitude is -4. Highest is still 0.</text>
        </g>
        <g className="ov1732-st ov1732-st2">
          <Chart upto={3} top={3} />
          <text className="ov1732-cap" x={160} y={24}>+5 reaches altitude 1, the new highest.</text>
        </g>
        <g className="ov1732-st ov1732-st3">
          <Chart upto={5} top={3} />
          <text className="ov1732-big" x={160} y={24}>Highest = 1</text>
          <text className="ov1732-cap" x={160} y={160}>Goal: the highest altitude reached on the trip.</text>
        </g>
      </svg>
      <p className="ov1732-goal"><b>Goal:</b> the highest altitude reached, starting from sea level, given the net gain of each step.</p>
    </div>
  )
}
