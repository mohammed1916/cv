export default function OverviewVisual() {
  const s = ["a", "a", "a", "b", "b"];
  return (
    <div className="ov395" role="img" aria-label="Any letter that appears fewer than k times cannot be in a valid substring, so split there and solve each piece the same way">
      <style>{`
.ov395 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov395 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov395 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov395 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov395 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov395 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov395 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov395-hl 6s infinite; }
.ov395 .k0 { animation-delay: 0s; } .ov395 .k1 { animation-delay: 2s; } .ov395 .k2 { animation-delay: 4s; }
.ov395 .mv { fill: var(--primary); animation: ov395-hl 6s infinite; opacity: 0.35; }
.ov395-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov395-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov395-cap 6s infinite; }
.ov395-cap.k1 { animation-delay: 2s; } .ov395-cap.k2 { animation-delay: 4s; }
.ov395-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov395-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov395-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov395 .hl, .ov395 .mv, .ov395-cap { animation: none; }
  .ov395 .hl, .ov395 .mv { opacity: 1; }
  .ov395-caps { display: flex; flex-direction: column; }
  .ov395-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {s.map((c, i) => <g key={i}><rect className={"bx hl k" + (c === "a" ? 0 : 1)} x={10 + i * 60} y="20" width="50" height="36" rx="6" /><text className="tx" x={35 + i * 60} y="44">{c}</text></g>)}
        <text className="dm" x="190" y="100">b appears 2 times, below k = 3: split at each b</text>
        <rect className="hl k2" x="10" y="112" width="160" height="28" rx="8" />
        <text className="tx" x="90" y="131">"aaa" is valid: length 3</text>
      </svg>
      <div className="ov395-caps">
        <span className="ov395-cap">Count letters: a appears 3 times (enough), b only 2 (too few for k = 3)</span>
        <span className="ov395-cap k1">Split the string at b: the piece "aaa" has every letter at least 3 times</span>
        <span className="ov395-cap k2">The best valid piece is "aaa", length 3</span>
      </div>
      <div className="ov395-goal">Goal: longest substring where every letter repeats at least k times</div>
    </div>
  );
}
