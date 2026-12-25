export default function OverviewVisual() {
  const t = ["a", "h", "b", "g", "d", "c"];
  const s = ["a", "b", "c"];
  return (
    <div className="ov392" role="img" aria-label="Walk the subsequence with one pointer and the long string with another; advance the long pointer every step and the short pointer only on a match">
      <style>{`
.ov392 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov392 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov392 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov392 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov392 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov392 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov392 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov392-hl 6s infinite; }
.ov392 .k0 { animation-delay: 0s; } .ov392 .k1 { animation-delay: 2s; } .ov392 .k2 { animation-delay: 4s; }
.ov392 .mv { fill: var(--primary); animation: ov392-hl 6s infinite; opacity: 0.35; }
.ov392-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov392-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov392-cap 6s infinite; }
.ov392-cap.k1 { animation-delay: 2s; } .ov392-cap.k2 { animation-delay: 4s; }
.ov392-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov392-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov392-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov392 .hl, .ov392 .mv, .ov392-cap { animation: none; }
  .ov392 .hl, .ov392 .mv { opacity: 1; }
  .ov392-caps { display: flex; flex-direction: column; }
  .ov392-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {t.map((c, i) => <g key={i}><rect className={"bx" + (i === 0 || i === 2 || i === 5 ? " hl k" + Math.min(2, [0, 2, 5].indexOf(i)) : "")} x={10 + i * 60} y="20" width="50" height="34" rx="6" /><text className="tx" x={35 + i * 60} y="42">{c}</text></g>)}
        {s.map((c, i) => <g key={"s" + i}><rect className="bx" x={10 + i * 60} y="82" width="50" height="34" rx="6" /><text className="tx" x={35 + i * 60} y="104">{c}</text></g>)}
        <text className="dm" x="190" y="142">a, b, c all found in order: true</text>
      </svg>
      <div className="ov392-caps">
        <span className="ov392-cap">Match a in t at position 0: advance the short pointer to b</span>
        <span className="ov392-cap k1">Match b at position 2, then c at position 5 in the long string</span>
        <span className="ov392-cap k2">All letters of s matched in order: return true</span>
      </div>
      <div className="ov392-goal">Goal: is s a subsequence of t, in O(length of t)</div>
    </div>
  );
}
