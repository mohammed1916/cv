const css = `
.ov1725-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1725-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1725-st { opacity: 0; animation: ov1725-fade 12s linear infinite; }
.ov1725-st1 { animation-delay: 3s; }
.ov1725-st2 { animation-delay: 6s; }
.ov1725-st3 { animation-delay: 9s; }
@keyframes ov1725-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1725-row { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
.ov1725-sq { fill: var(--primary); fill-opacity: .35; stroke: var(--primary); stroke-width: 1.4; }
.ov1725-best { fill: var(--primary); fill-opacity: .6; stroke: var(--primary); stroke-width: 2; }
.ov1725-tx { fill: var(--text); font: 600 12px ui-monospace, monospace; dominant-baseline: middle; }
.ov1725-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; dominant-baseline: middle; }
.ov1725-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1725-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1725-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1725-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1725-st { animation: none; opacity: 0; }
  .ov1725-st3 { opacity: 1; }
}
`

// Rectangles [width, height]: [5, 8], [3, 9], [5, 12]. A rectangle cuts a square of side min(width, height).
const rects = [[5, 8], [3, 9], [5, 12]]
const Rows = ({ cls = () => 'ov1725-row', shown = 3 }) => rects.slice(0, shown).map(([w, h], i) => (
  <g key={i}>
    <rect className={cls(i)} x={10} y={18 + i * 34} width={300} height={28} rx={6} />
    <text className="ov1725-tx" x={20} y={32 + i * 34}>{`rect ${i + 1}: ${w} x ${h}`}</text>
    <text className="ov1725-lb" x={220} y={32 + i * 34}>{`side ${Math.min(w, h)}`}</text>
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1725-root" role="img" aria-label="For each rectangle, the largest square it can cut has the smaller side; count how many rectangles reach the largest such side.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1725-st ov1725-st0">
          <Rows />
          <text className="ov1725-cap" x={160} y={120}>Each rectangle yields a square of side min(width, height).</text>
        </g>
        <g className="ov1725-st ov1725-st1">
          <Rows cls={i => (i === 0 ? 'ov1725-best' : 'ov1725-row')} />
          <text className="ov1725-cap" x={160} y={120}>Rect 1: side 5 is the biggest so far. Count 1.</text>
        </g>
        <g className="ov1725-st ov1725-st2">
          <Rows cls={i => (i === 0 || i === 2 ? 'ov1725-best' : 'ov1725-row')} />
          <text className="ov1725-cap" x={160} y={120}>Rect 2 side 3 is smaller. Rect 3 ties at 5.</text>
        </g>
        <g className="ov1725-st ov1725-st3">
          <text className="ov1725-big" x={160} y={92}>count = 2</text>
          <text className="ov1725-cap" x={160} y={120}>Goal: how many rectangles reach the largest square side.</text>
        </g>
      </svg>
      <p className="ov1725-goal"><b>Goal:</b> count the rectangles that can cut the largest possible square.</p>
    </div>
  )
}
