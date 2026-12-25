export default function OverviewVisual() {
  const cands = [69, 88, 96];
  const lo = 50, hi = 100;
  return (
    <div className="ov248" role="img" aria-label="Count strobogrammatic numbers between two bounds by checking each candidate length and keeping those in range">
      <style>{`
.ov248 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov248 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov248 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov248 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov248 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov248 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov248 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov248-hl 6s infinite; }
.ov248 .k0 { animation-delay: 0s; } .ov248 .k1 { animation-delay: 2s; } .ov248 .k2 { animation-delay: 4s; }
.ov248 .mv { fill: var(--primary); animation: ov248-hl 6s infinite; opacity: 0.35; }
.ov248-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov248-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov248-cap 6s infinite; }
.ov248-cap.k1 { animation-delay: 2s; } .ov248-cap.k2 { animation-delay: 4s; }
.ov248-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov248-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov248-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov248 .hl, .ov248 .mv, .ov248-cap { animation: none; }
  .ov248 .hl, .ov248 .mv { opacity: 1; }
  .ov248-caps { display: flex; flex-direction: column; }
  .ov248-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        <line className="ln" x1="20" y1="70" x2="360" y2="70" />
        <text className="dm" x="20" y="98">{lo}</text>
        <text className="dm" x="360" y="98">{hi}</text>
        <rect className="hl k0" x="20" y="48" width="340" height="44" rx="10" />
        {cands.map((c, i) => <g key={c}><circle className={"bx hl k" + (i + 1)} cx={60 + (c - lo) * 3.2} cy="70" r="8" /><text className="dm" x={60 + (c - lo) * 3.2} y="54">{c}</text></g>)}
        <text className="dm" x="190" y="124">3 strobogrammatic numbers fall in [50, 100]</text>
      </svg>
      <div className="ov248-caps">
        <span className="ov248-cap">The range runs from 50 to 100, a 2-digit span</span>
        <span className="ov248-cap k1">Candidates 69, 88 and 96 are strobogrammatic and inside the bounds</span>
        <span className="ov248-cap k2">Count them: the answer is 3</span>
      </div>
      <div className="ov248-goal">Goal: count strobogrammatic values in a range without listing all of them</div>
    </div>
  );
}
