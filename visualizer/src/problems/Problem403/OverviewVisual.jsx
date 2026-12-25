export default function OverviewVisual() {
  const stones = [0, 1, 3, 5, 6, 8, 12, 17];
  const x = (v) => 14 + v * 20;
  return (
    <div className="ov403" role="img" aria-label="Store each stone's reachable jump sizes; from a stone with last jump k, the next jump is k minus 1, k or k plus 1, and only landings on stones count">
      <style>{`
.ov403 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov403 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov403 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov403 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov403 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov403 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov403 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov403-hl 6s infinite; }
.ov403 .k0 { animation-delay: 0s; } .ov403 .k1 { animation-delay: 2s; } .ov403 .k2 { animation-delay: 4s; }
.ov403 .mv { fill: var(--primary); animation: ov403-hl 6s infinite; opacity: 0.35; }
.ov403-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov403-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov403-cap 6s infinite; }
.ov403-cap.k1 { animation-delay: 2s; } .ov403-cap.k2 { animation-delay: 4s; }
.ov403-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov403-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov403-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov403 .hl, .ov403 .mv, .ov403-cap { animation: none; }
  .ov403 .hl, .ov403 .mv { opacity: 1; }
  .ov403-caps { display: flex; flex-direction: column; }
  .ov403-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        <line className="ln" x1="14" y1="100" x2="370" y2="100" />
        {stones.map((s, i) => <g key={i}><circle className={"bx" + (i > 3 ? " hl k2" : " hl k0")} cx={x(s)} cy="100" r="8" /><text className="dm" x={x(s)} y="124">{s}</text></g>)}
        <path className="hl k1" d={"M " + x(0) + " 100 Q " + x(0.5) + " 40 " + x(1) + " 100"} fill="none" strokeWidth="2" />
        <text className="dm" x="190" y="60">jump sizes 1, 2, 3 ... each landing must be a stone</text>
      </svg>
      <div className="ov403-caps">
        <span className="ov403-cap">Frog starts on stone 0 with a jump of 1 to stone 1</span>
        <span className="ov403-cap k1">From stone 1 a jump of 2 lands on 3; each next jump is one size larger</span>
        <span className="ov403-cap k2">The frog reaches the last stone 17, so the answer is true</span>
      </div>
      <div className="ov403-goal">Goal: can the frog cross to the last stone with jumps of k-1, k, k+1?</div>
    </div>
  );
}
