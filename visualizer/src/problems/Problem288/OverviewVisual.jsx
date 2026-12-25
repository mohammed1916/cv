export default function OverviewVisual() {
  const buckets = [["d2r", ["deer", "door"], "not unique"], ["c2e", [], "unique"]];
  return (
    <div className="ov288" role="img" aria-label="Group dictionary words by their abbreviation; a query is unique when its bucket is empty or holds only the query word itself">
      <style>{`
.ov288 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov288 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov288 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov288 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov288 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov288 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov288 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov288-hl 6s infinite; }
.ov288 .k0 { animation-delay: 0s; } .ov288 .k1 { animation-delay: 2s; } .ov288 .k2 { animation-delay: 4s; }
.ov288 .mv { fill: var(--primary); animation: ov288-hl 6s infinite; opacity: 0.35; }
.ov288-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov288-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov288-cap 6s infinite; }
.ov288-cap.k1 { animation-delay: 2s; } .ov288-cap.k2 { animation-delay: 4s; }
.ov288-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov288-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov288-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov288 .hl, .ov288 .mv, .ov288-cap { animation: none; }
  .ov288 .hl, .ov288 .mv { opacity: 1; }
  .ov288-caps { display: flex; flex-direction: column; }
  .ov288-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {buckets.map((b, i) => <g key={i}><rect className={"hl k" + i} x="20" y={14 + i * 58} width="120" height="40" rx="8" /><text className="tx" x="80" y={40 + i * 58}>{b[0]}</text>{b[1].map((w, j) => <g key={j}><rect className="bx" x={160 + j * 80} y={14 + i * 58} width="70" height="40" rx="6" /><text className="tx" x={195 + j * 80} y={40 + i * 58}>{w}</text></g>)}<text className="dm" x="320" y={40 + i * 58}>{b[2]}</text></g>)}
        <text className="dm" x="190" y="140">query "dear" maps to d2r; "cake" maps to c2e</text>
      </svg>
      <div className="ov288-caps">
        <span className="ov288-cap">Bucket d2r holds deer and door: two different words share the abbreviation</span>
        <span className="ov288-cap k1">Query dear: the bucket has words other than itself, so it is not unique</span>
        <span className="ov288-cap k2">Query cake: bucket c2e is empty, so it is unique</span>
      </div>
      <div className="ov288-goal">Goal: answer each abbreviation check in O(1) after one grouping pass</div>
    </div>
  );
}
