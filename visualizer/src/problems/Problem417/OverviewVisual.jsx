export default function OverviewVisual() {
  const h = [[1, 2, 2], [3, 2, 3], [2, 4, 5]];
  return (
    <div className="ov417" role="img" aria-label="Flood inward from each ocean's border, moving only to cells that are not lower; cells reached from both oceans can drain to both">
      <style>{`
.ov417 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov417 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov417 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov417 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov417 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov417 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov417 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov417-hl 6s infinite; }
.ov417 .k0 { animation-delay: 0s; } .ov417 .k1 { animation-delay: 2s; } .ov417 .k2 { animation-delay: 4s; }
.ov417 .mv { fill: var(--primary); animation: ov417-hl 6s infinite; opacity: 0.35; }
.ov417-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov417-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov417-cap 6s infinite; }
.ov417-cap.k1 { animation-delay: 2s; } .ov417-cap.k2 { animation-delay: 4s; }
.ov417-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov417-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov417-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov417 .hl, .ov417 .mv, .ov417-cap { animation: none; }
  .ov417 .hl, .ov417 .mv { opacity: 1; }
  .ov417-caps { display: flex; flex-direction: column; }
  .ov417-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {h.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className={"bx" + (r === 0 || c === 0 ? " hl k0" : "") + (r === 2 || c === 2 ? " hl k1" : "")} x={40 + c * 60} y={10 + r * 48} width="52" height="40" rx="6" /><text className="tx" x={66 + c * 60} y={34 + r * 48}>{v}</text></g>))}
        <text className="dm" x="250" y="40">Pacific: top and left edges</text>
        <text className="dm" x="250" y="60">Atlantic: bottom and right edges</text>
        <text className="dm" x="250" y="100">cells reached by both floods are the answer</text>
      </svg>
      <div className="ov417-caps">
        <span className="ov417-cap">Flood from the Pacific edges, moving uphill or flat only</span>
        <span className="ov417-cap k1">Flood from the Atlantic edges the same way</span>
        <span className="ov417-cap k2">Cells reached by both floods can drain to both oceans</span>
      </div>
      <div className="ov417-goal">Goal: cells from which rain flows to both oceans, with reverse floods</div>
    </div>
  );
}
