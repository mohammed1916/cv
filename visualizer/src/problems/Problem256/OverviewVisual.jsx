export default function OverviewVisual() {
  const costs = [[1, 5, 3], [2, 9, 4]];
  const dp = [[1, 5, 3], [5, 10, 5]];
  return (
    <div className="ov256" role="img" aria-label="Paint each house in a colour that differs from the previous house; each cell keeps the cheapest total ending in that colour">
      <style>{`
.ov256 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov256 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov256 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov256 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov256 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov256 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov256 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov256-hl 6s infinite; }
.ov256 .k0 { animation-delay: 0s; } .ov256 .k1 { animation-delay: 2s; } .ov256 .k2 { animation-delay: 4s; }
.ov256 .mv { fill: var(--primary); animation: ov256-hl 6s infinite; opacity: 0.35; }
.ov256-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov256-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov256-cap 6s infinite; }
.ov256-cap.k1 { animation-delay: 2s; } .ov256-cap.k2 { animation-delay: 4s; }
.ov256-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov256-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov256-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov256 .hl, .ov256 .mv, .ov256-cap { animation: none; }
  .ov256 .hl, .ov256 .mv { opacity: 1; }
  .ov256-caps { display: flex; flex-direction: column; }
  .ov256-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        <text className="dm" x="16" y="18">costs</text>
        {costs.map((r, i) => r.map((v, c) => <g key={"c" + i + c}><rect className="bx" x={60 + c * 90} y={6 + i * 40} width="72" height="32" rx="6" /><text className="tx" x={96 + c * 90} y={27 + i * 40}>{v}</text></g>))}
        {dp.map((r, i) => r.map((v, c) => <g key={"d" + i + c}><rect className={"hl k" + (i === 0 ? 0 : 1)} x={60 + c * 90} y={100 + i * 40} width="72" height="32" rx="6" /><text className="tx" x={96 + c * 90} y={121 + i * 40}>{v}</text></g>))}
        <text className="dm" x="16" y="118">dp</text>
        <text className="dm" x="190" y="164">house 2 red = 2 + min(5, 3) = 5</text>
      </svg>
      <div className="ov256-caps">
        <span className="ov256-cap">House 1: the totals are its own costs: red 1, green 5, blue 3</span>
        <span className="ov256-cap k1">House 2 red: 2 + cheapest of green and blue (3) = 5; green and blue are computed the same way</span>
        <span className="ov256-cap k2">Minimum over the last row, 5, is the answer</span>
      </div>
      <div className="ov256-goal">Goal: the cheapest colouring with no two neighbours in one colour</div>
    </div>
  );
}
