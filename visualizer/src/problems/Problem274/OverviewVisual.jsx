export default function OverviewVisual() {
  const c = [6, 5, 3, 1, 0];
  return (
    <div className="ov274" role="img" aria-label="Sort citations high to low; the h-index is the last rank whose citation count still reaches that rank">
      <style>{`
.ov274 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov274 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov274 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov274 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov274 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov274 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov274 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov274-hl 6s infinite; }
.ov274 .k0 { animation-delay: 0s; } .ov274 .k1 { animation-delay: 2s; } .ov274 .k2 { animation-delay: 4s; }
.ov274 .mv { fill: var(--primary); animation: ov274-hl 6s infinite; opacity: 0.35; }
.ov274-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov274-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov274-cap 6s infinite; }
.ov274-cap.k1 { animation-delay: 2s; } .ov274-cap.k2 { animation-delay: 4s; }
.ov274-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov274-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov274-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov274 .hl, .ov274 .mv, .ov274-cap { animation: none; }
  .ov274 .hl, .ov274 .mv { opacity: 1; }
  .ov274-caps { display: flex; flex-direction: column; }
  .ov274-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {c.map((v, i) => <g key={i}><rect className={"bx" + (i < 3 ? " hl k" + Math.min(i, 2) : "")} x={20 + i * 66} y={130 - v * 14} width="50" height={v * 14} rx="4" /><text className="tx" x={45 + i * 66} y="146">{"#" + (i + 1)}</text><text className="dm" x={45 + i * 66} y={124 - v * 14}>{v}</text></g>)}
        <line className="ln" x1="10" y1="60" x2="360" y2="60" strokeDasharray="4 4" />
        <text className="dm" x="300" y="56">h = 3</text>
      </svg>
      <div className="ov274-caps">
        <span className="ov274-cap">Sorted: 6, 5, 3, 1, 0; rank 1 has 6 citations, rank 2 has 5</span>
        <span className="ov274-cap k1">Rank 3 has 3 citations, which is at least 3, so it still counts</span>
        <span className="ov274-cap k2">Rank 4 has 1 citation, which is less than 4: stop, h = 3</span>
      </div>
      <div className="ov274-goal">Goal: largest h with at least h papers each cited at least h times</div>
    </div>
  );
}
