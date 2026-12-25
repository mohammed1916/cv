export default function OverviewVisual() {
  const parts = [["1", 1, "×1"], ["4", 2, "×2"], ["6", 3, "×3"]];
  return (
    <div className="ov339" role="img" aria-label="Walk the nested list; each integer is weighted by its depth, and going one level deeper adds one to the depth">
      <style>{`
.ov339 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov339 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov339 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov339 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov339 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov339 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov339 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov339-hl 6s infinite; }
.ov339 .k0 { animation-delay: 0s; } .ov339 .k1 { animation-delay: 2s; } .ov339 .k2 { animation-delay: 4s; }
.ov339 .mv { fill: var(--primary); animation: ov339-hl 6s infinite; opacity: 0.35; }
.ov339-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov339-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov339-cap 6s infinite; }
.ov339-cap.k1 { animation-delay: 2s; } .ov339-cap.k2 { animation-delay: 4s; }
.ov339-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov339-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov339-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov339 .hl, .ov339 .mv, .ov339-cap { animation: none; }
  .ov339 .hl, .ov339 .mv { opacity: 1; }
  .ov339-caps { display: flex; flex-direction: column; }
  .ov339-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {parts.map((p, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 110} y="30" width="90" height="46" rx="8" /><text className="tx" x={65 + i * 110} y="58">{p[0]}</text><text className="dm" x={65 + i * 110} y="72">depth {p[1]}</text></g>)}
        <text className="dm" x="190" y="112">1·1 + 4·2 + 6·3 = 27</text>
      </svg>
      <div className="ov339-caps">
        <span className="ov339-cap">1 sits at depth 1: contributes 1 × 1 = 1</span>
        <span className="ov339-cap k1">4 is inside one more list: depth 2, contributes 4 × 2 = 8</span>
        <span className="ov339-cap k2">6 is two lists deep: depth 3, contributes 6 × 3 = 18; the total is 27</span>
      </div>
      <div className="ov339-goal">Goal: weighted sum of nested integers with each depth weight</div>
    </div>
  );
}
