export default function OverviewVisual() {
  const vals = [0, 1, 2, 4, 5, 7];
  return (
    <div className="ov228" role="img" aria-label="Sorted values are grouped into runs of consecutive numbers; each run is written as start to end or a single value">
      <style>{`
.ov228 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov228 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov228 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov228 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov228 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov228 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov228 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov228-hl 6s infinite; }
.ov228 .k0 { animation-delay: 0s; } .ov228 .k1 { animation-delay: 2s; } .ov228 .k2 { animation-delay: 4s; }
.ov228 .mv { fill: var(--primary); animation: ov228-hl 6s infinite; opacity: 0.35; }
.ov228-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov228-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov228-cap 6s infinite; }
.ov228-cap.k1 { animation-delay: 2s; } .ov228-cap.k2 { animation-delay: 4s; }
.ov228-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov228-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov228-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov228 .hl, .ov228 .mv, .ov228-cap { animation: none; }
  .ov228 .hl, .ov228 .mv { opacity: 1; }
  .ov228-caps { display: flex; flex-direction: column; }
  .ov228-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 140">
        <line className="ln" x1="20" y1="60" x2="360" y2="60" />
        {vals.map((v, i) => <g key={i}><circle className="bx" cx={24 + v * 46} cy="60" r="12" /><text className="tx" x={24 + v * 46} y="65">{v}</text></g>)}
        <rect className="hl k0" x="2" y="40" width="108" height="40" rx="18" />
        <rect className="hl k1" x="190" y="40" width="98" height="40" rx="18" />
        <rect className="hl k2" x="316" y="40" width="40" height="40" rx="18" />
        <text className="dm" x="190" y="110">runs: 0-2 | 4-5 | 7</text>
      </svg>
      <div className="ov228-caps">
        <span className="ov228-cap">0, 1, 2 are consecutive: the first run is 0→2</span>
        <span className="ov228-cap k1">4 and 5 form the next run: 4→5 (3 is missing, so a new run starts)</span>
        <span className="ov228-cap k2">7 stands alone: output "7"</span>
      </div>
      <div className="ov228-goal">Goal: report the ranges that cover the list with no gaps inside them</div>
    </div>
  );
}
