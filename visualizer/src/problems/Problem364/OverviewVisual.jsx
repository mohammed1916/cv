export default function OverviewVisual() {
  const parts = [["1", "×3"], ["4", "×2"], ["6", "×1"]];
  return (
    <div className="ov364" role="img" aria-label="Weight each integer by how many lists deep it sits counted from the bottom: the deepest integers have weight 1, and each level up adds one">
      <style>{`
.ov364 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov364 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov364 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov364 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov364 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov364 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov364 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov364-hl 6s infinite; }
.ov364 .k0 { animation-delay: 0s; } .ov364 .k1 { animation-delay: 2s; } .ov364 .k2 { animation-delay: 4s; }
.ov364 .mv { fill: var(--primary); animation: ov364-hl 6s infinite; opacity: 0.35; }
.ov364-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov364-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov364-cap 6s infinite; }
.ov364-cap.k1 { animation-delay: 2s; } .ov364-cap.k2 { animation-delay: 4s; }
.ov364-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov364-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov364-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov364 .hl, .ov364 .mv, .ov364-cap { animation: none; }
  .ov364 .hl, .ov364 .mv { opacity: 1; }
  .ov364-caps { display: flex; flex-direction: column; }
  .ov364-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {parts.map((p, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 110} y="30" width="90" height="46" rx="8" /><text className="tx" x={65 + i * 110} y="58">{p[0]}</text><text className="dm" x={65 + i * 110} y="72">weight {p[1]}</text></g>)}
        <text className="dm" x="190" y="112">max depth 3: 1·3 + 4·2 + 6·1 = 17</text>
      </svg>
      <div className="ov364-caps">
        <span className="ov364-cap">Find the max depth first: 6 sits in the deepest list, depth 3</span>
        <span className="ov364-cap k1">Weight from the bottom: 1 is at depth 1, so its weight is 3</span>
        <span className="ov364-cap k2">Sum: 1·3 + 4·2 + 6·1 = 17</span>
      </div>
      <div className="ov364-goal">Goal: nested weight sum where deeper integers count less</div>
    </div>
  );
}
