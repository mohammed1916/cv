export default function OverviewVisual() {
  const words = ["x", "a", "y", "a", "b"];
  return (
    <div className="ov245" role="img" aria-label="When both words are the same, keep the previous occurrence and measure each new one against it">
      <style>{`
.ov245 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov245 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov245 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov245 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov245 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov245 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov245 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov245-hl 6s infinite; }
.ov245 .k0 { animation-delay: 0s; } .ov245 .k1 { animation-delay: 2s; } .ov245 .k2 { animation-delay: 4s; }
.ov245 .mv { fill: var(--primary); animation: ov245-hl 6s infinite; opacity: 0.35; }
.ov245-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov245-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov245-cap 6s infinite; }
.ov245-cap.k1 { animation-delay: 2s; } .ov245-cap.k2 { animation-delay: 4s; }
.ov245-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov245-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov245-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov245 .hl, .ov245 .mv, .ov245-cap { animation: none; }
  .ov245 .hl, .ov245 .mv { opacity: 1; }
  .ov245-caps { display: flex; flex-direction: column; }
  .ov245-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {words.map((w, i) => <g key={i}><rect className={"bx" + (w === "a" ? " " : "")} x={8 + i * 70} y="20" width="54" height="36" rx="6" /><text className="tx" x={35 + i * 70} y="44">{w}</text><text className="dm" x={35 + i * 70} y="72">{i}</text></g>)}
        <rect className="hl k0" x="78" y="16" width="54" height="44" rx="8" />
        <rect className="hl k1" x="218" y="16" width="54" height="44" rx="8" />
        <text className="dm" x="190" y="112">a at 1 and a at 3: distance 2</text>
      </svg>
      <div className="ov245-caps">
        <span className="ov245-cap">First a is at index 1; there is no earlier a to compare with</span>
        <span className="ov245-cap k1">Second a at index 3: the gap to the previous a is 2</span>
        <span className="ov245-cap k2">The last word b changes nothing, so the answer is 2</span>
      </div>
      <div className="ov245-goal">Goal: minimum distance between two different occurrences of the same word</div>
    </div>
  );
}
