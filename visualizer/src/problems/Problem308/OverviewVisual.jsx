export default function OverviewVisual() {
  return (
    <div className="ov308" role="img" aria-label="A 2D Fenwick tree is a grid of 1D Fenwick trees; a cell update touches the covering rows and columns, and a rectangle is four corner prefix sums">
      <style>{`
.ov308 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov308 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov308 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov308 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov308 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov308 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov308 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov308-hl 6s infinite; }
.ov308 .k0 { animation-delay: 0s; } .ov308 .k1 { animation-delay: 2s; } .ov308 .k2 { animation-delay: 4s; }
.ov308 .mv { fill: var(--primary); animation: ov308-hl 6s infinite; opacity: 0.35; }
.ov308-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov308-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov308-cap 6s infinite; }
.ov308-cap.k1 { animation-delay: 2s; } .ov308-cap.k2 { animation-delay: 4s; }
.ov308-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov308-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov308-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov308 .hl, .ov308 .mv, .ov308-cap { animation: none; }
  .ov308 .hl, .ov308 .mv { opacity: 1; }
  .ov308-caps { display: flex; flex-direction: column; }
  .ov308-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => <rect key={r + "-" + c} className={"bx" + (r === 1 && c === 2 ? " hl k0" : "") + (r === 2 && c === 2 ? " hl k1" : "")} x={20 + c * 40} y={10 + r * 40} width="36" height="36" rx="4" />))}
        <rect className="hl k2" x="20" y="10" width="36" height="36" rx="4" />
        <text className="dm" x="270" y="60">update (1,2) by +d:</text>
        <text className="dm" x="270" y="80">covering rows and columns</text>
        <text className="dm" x="270" y="100">get updated (cells in orange)</text>
      </svg>
      <div className="ov308-caps">
        <span className="ov308-cap">Update cell (1,2): the tree rows and columns that cover it are touched</span>
        <span className="ov308-cap k1">Four corner prefix sums give any rectangle total</span>
        <span className="ov308-cap k2">Answer = P(r2,c2) - P(r1-1,c2) - P(r2,c1-1) + P(r1-1,c1-1)</span>
      </div>
      <div className="ov308-goal">Goal: 2D point update and rectangle sum in O(log m log n)</div>
    </div>
  );
}
