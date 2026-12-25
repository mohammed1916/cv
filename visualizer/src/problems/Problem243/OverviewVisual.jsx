export default function OverviewVisual() {
  const words = ["a", "x", "b", "x", "a", "b"];
  return (
    <div className="ov243" role="img" aria-label="Scan the words once; keep the latest index of each target and measure the gap each time one of them appears">
      <style>{`
.ov243 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov243 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov243 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov243 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov243 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov243 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov243 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov243-hl 6s infinite; }
.ov243 .k0 { animation-delay: 0s; } .ov243 .k1 { animation-delay: 2s; } .ov243 .k2 { animation-delay: 4s; }
.ov243 .mv { fill: var(--primary); animation: ov243-hl 6s infinite; opacity: 0.35; }
.ov243-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov243-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov243-cap 6s infinite; }
.ov243-cap.k1 { animation-delay: 2s; } .ov243-cap.k2 { animation-delay: 4s; }
.ov243-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov243-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov243-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov243 .hl, .ov243 .mv, .ov243-cap { animation: none; }
  .ov243 .hl, .ov243 .mv { opacity: 1; }
  .ov243-caps { display: flex; flex-direction: column; }
  .ov243-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {words.map((w, i) => <g key={i}><rect className={"bx" + (i === 2 || i === 4 || i === 5 ? " " : "")} x={8 + i * 60} y="20" width="48" height="36" rx="6" /><text className="tx" x={32 + i * 60} y="44">{w}</text><text className="dm" x={32 + i * 60} y="72">{i}</text></g>)}
        <rect className="hl k0" x="130" y="16" width="56" height="44" rx="8" />
        <rect className="hl k1" x="250" y="16" width="56" height="44" rx="8" />
        <rect className="hl k2" x="310" y="16" width="56" height="44" rx="8" />
        <text className="dm" x="190" y="118">gaps: 2 (index 2 vs 0), 2 (index 4 vs 2), 1 (index 5 vs 4)</text>
      </svg>
      <div className="ov243-caps">
        <span className="ov243-cap">b at index 2: last a was at 0, so the gap is 2</span>
        <span className="ov243-cap k1">a at index 4: last b was at 2, the gap is 2</span>
        <span className="ov243-cap k2">b at index 5: last a was at 4, the gap is 1, the best so far</span>
      </div>
      <div className="ov243-goal">Goal: the minimum distance between any a and any b in one pass</div>
    </div>
  );
}
