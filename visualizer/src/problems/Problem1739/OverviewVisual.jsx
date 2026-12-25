const css = `
.ov1739-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1739-root svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.ov1739-st { opacity: 0; animation: ov1739-fade 12s linear infinite; }
.ov1739-st1 { animation-delay: 3s; }
.ov1739-st2 { animation-delay: 6s; }
.ov1739-st3 { animation-delay: 9s; }
@keyframes ov1739-fade { 0% { opacity: 1; } 24% { opacity: 1; } 25% { opacity: 0; } 100% { opacity: 0; } }
.ov1739-up { fill: var(--surface2); stroke: var(--border); stroke-width: 1.1; }
.ov1739-fl { fill: var(--primary); fill-opacity: .45; stroke: var(--primary); stroke-width: 1.4; }
.ov1739-tx { fill: var(--text); font: 700 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1739-lb { fill: var(--text-dim); font: 600 11px system-ui, sans-serif; text-anchor: middle; }
.ov1739-cap { fill: var(--text-dim); font: 500 12px system-ui, sans-serif; text-anchor: middle; }
.ov1739-big { fill: var(--text); font: 700 20px system-ui, sans-serif; text-anchor: middle; }
.ov1739-goal { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1739-goal b { color: var(--text); }
@media (prefers-reduced-motion: reduce) {
  .ov1739-st { animation: none; opacity: 0; }
  .ov1739-st3 { opacity: 1; }
}
`

// n = 10 boxes. A corner pyramid with m layers holds m(m+1)(m+2)/6 boxes: 1, 4, 10. So m = 3 uses all 10.
// Its floor has m(m+1)/2 = 6 boxes, arranged as a triangle of rows 3, 2, 1.
const FLOOR = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0]]
const Floor = ({ cls = () => 'ov1739-fl' }) => FLOOR.map(([r, c], i) => (
  <g key={i}>
    <rect className={cls(i)} x={120 + c * 34 - r * 17} y={40 + r * 26} width={30} height={22} rx={4} />
  </g>
))

export default function OverviewVisual() {
  return (
    <div className="ov1739-root" role="img" aria-label="Build the corner pyramid with as many boxes as possible; the boxes on the floor are the ones that must sit directly on it.">
      <style>{css}</style>
      <svg viewBox="0 0 320 130" aria-hidden="true">
        <g className="ov1739-st ov1739-st0">
          <text className="ov1739-cap" x={160} y={60}>10 unit boxes to place in a corner.</text>
          <text className="ov1739-cap" x={160} y={80}>Each box must touch the floor or another box.</text>
        </g>
        <g className="ov1739-st ov1739-st1">
          <text className="ov1739-cap" x={160} y={40}>Pyramids of m = 1, 2, 3 layers hold 1, 4, 10 boxes.</text>
          <text className="ov1739-cap" x={160} y={58}>m = 3 uses all 10 boxes, with nothing left over.</text>
          <Floor cls={() => 'ov1739-up'} />
        </g>
        <g className="ov1739-st ov1739-st2">
          <Floor />
          <text className="ov1739-cap" x={160} y={110}>Floor layer of m = 3 pyramid: 3 + 2 + 1 = 6 boxes.</text>
        </g>
        <g className="ov1739-st ov1739-st3">
          <text className="ov1739-big" x={160} y={100}>answer 6</text>
          <text className="ov1739-cap" x={160} y={122}>Goal: fewest boxes that must sit on the floor.</text>
        </g>
      </svg>
      <p className="ov1739-goal"><b>Goal:</b> stack n boxes in a corner so each touches the floor or another box, using as few floor boxes as possible.</p>
    </div>
  )
}
