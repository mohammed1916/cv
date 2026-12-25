export default function OverviewVisual() {
  const diff = [0, 1, 1, -1, 0, 0];
  return (
    <div className="ov370" role="img" aria-label="Record each increment as +inc at its start and -inc just after its end, then one running sum over the array restores every value">
      <style>{`
.ov370 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov370 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov370 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov370 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov370 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov370 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov370 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov370-hl 6s infinite; }
.ov370 .k0 { animation-delay: 0s; } .ov370 .k1 { animation-delay: 2s; } .ov370 .k2 { animation-delay: 4s; }
.ov370 .mv { fill: var(--primary); animation: ov370-hl 6s infinite; opacity: 0.35; }
.ov370-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov370-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov370-cap 6s infinite; }
.ov370-cap.k1 { animation-delay: 2s; } .ov370-cap.k2 { animation-delay: 4s; }
.ov370-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov370-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov370-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov370 .hl, .ov370 .mv, .ov370-cap { animation: none; }
  .ov370 .hl, .ov370 .mv { opacity: 1; }
  .ov370-caps { display: flex; flex-direction: column; }
  .ov370-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {diff.map((v, i) => <g key={i}><rect className={"bx" + (v ? " hl k" + Math.min(2, i % 3) : "")} x={10 + i * 60} y="20" width="50" height="34" rx="6" /><text className="tx" x={35 + i * 60} y="43">{v}</text><text className="dm" x={35 + i * 60} y="72">{"i" + i}</text></g>)}
        <text className="dm" x="190" y="108">running sum: 0, 1, 2, 1, 1 gives the final array</text>
      </svg>
      <div className="ov370-caps">
        <span className="ov370-cap">Update [1, 3] by +2 marks +2 at index 1 and -2 at index 4</span>
        <span className="ov370-cap k1">Each update adds its start and subtracts its end; more updates just add more marks</span>
        <span className="ov370-cap k2">A single running sum across the difference array gives the final values</span>
      </div>
      <div className="ov370-goal">Goal: apply many range increments in O(n + updates)</div>
    </div>
  );
}
