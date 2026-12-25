export default function OverviewVisual() {
  const c = [0, 1, 3, 5, 6];
  return (
    <div className="ov275" role="img" aria-label="Citations are already sorted ascending; binary search finds the first position where the papers from there on have enough citations">
      <style>{`
.ov275 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov275 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov275 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov275 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov275 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov275 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov275 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov275-hl 6s infinite; }
.ov275 .k0 { animation-delay: 0s; } .ov275 .k1 { animation-delay: 2s; } .ov275 .k2 { animation-delay: 4s; }
.ov275 .mv { fill: var(--primary); animation: ov275-hl 6s infinite; opacity: 0.35; }
.ov275-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov275-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov275-cap 6s infinite; }
.ov275-cap.k1 { animation-delay: 2s; } .ov275-cap.k2 { animation-delay: 4s; }
.ov275-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov275-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov275-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov275 .hl, .ov275 .mv, .ov275-cap { animation: none; }
  .ov275 .hl, .ov275 .mv { opacity: 1; }
  .ov275-caps { display: flex; flex-direction: column; }
  .ov275-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {c.map((v, i) => <g key={i}><rect className="bx" x={20 + i * 66} y="22" width="50" height="34" rx="6" /><text className="tx" x={45 + i * 66} y="45">{v}</text><text className="dm" x={45 + i * 66} y="72">{"i" + i}</text></g>)}
        <rect className="hl k0" x="20" y="16" width="50" height="46" rx="8" />
        <rect className="hl k1" x="152" y="16" width="50" height="46" rx="8" />
        <rect className="hl k2" x="218" y="16" width="50" height="46" rx="8" />
        <text className="dm" x="190" y="110">papers from index 2 on: 3 papers, 3 citations each at least 3</text>
      </svg>
      <div className="ov275-caps">
        <span className="ov275-cap">Mid at index 0 has 0 citations: too few, search right</span>
        <span className="ov275-cap k1">Mid at index 2 has 3 citations and 3 papers remain: enough, search left</span>
        <span className="ov275-cap k2">Answer h = n - first index = 5 - 2 = 3</span>
      </div>
      <div className="ov275-goal">Goal: h-index from sorted citations in O(log n) by binary search</div>
    </div>
  );
}
