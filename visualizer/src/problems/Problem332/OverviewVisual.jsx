export default function OverviewVisual() {
  const path = ["X", "Y", "W", "X", "Z"];
  return (
    <div className="ov332" role="img" aria-label="Always take the smallest unused ticket out of the current stop; when a stop has none left, record it as the end and reverse the record">
      <style>{`
.ov332 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov332 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov332 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov332 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov332 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov332 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov332 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov332-hl 6s infinite; }
.ov332 .k0 { animation-delay: 0s; } .ov332 .k1 { animation-delay: 2s; } .ov332 .k2 { animation-delay: 4s; }
.ov332 .mv { fill: var(--primary); animation: ov332-hl 6s infinite; opacity: 0.35; }
.ov332-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov332-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov332-cap 6s infinite; }
.ov332-cap.k1 { animation-delay: 2s; } .ov332-cap.k2 { animation-delay: 4s; }
.ov332-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov332-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov332-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov332 .hl, .ov332 .mv, .ov332-cap { animation: none; }
  .ov332 .hl, .ov332 .mv { opacity: 1; }
  .ov332-caps { display: flex; flex-direction: column; }
  .ov332-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {path.map((p, i) => <g key={i}><circle className={"bx hl k" + Math.min(2, Math.floor(i / 2))} cx={30 + i * 84} cy="50" r="20" /><text className="tx" x={30 + i * 84} y="55">{p}</text>{i < 4 ? <line className="ln" x1={52 + i * 84} y1="50" x2={60 + i * 84} y2="50" /> : null}</g>)}
        <text className="dm" x="190" y="120">always the lexically smallest next stop; a dead end is added last and reversed</text>
      </svg>
      <div className="ov332-caps">
        <span className="ov332-cap">From X the smallest next stop is taken first, then the walk continues</span>
        <span className="ov332-cap k1">The walk follows the smallest choices and records dead ends as it goes</span>
        <span className="ov332-cap k2">Reversing the recorded dead ends gives the full itinerary X, Y, W, X, Z</span>
      </div>
      <div className="ov332-goal">Goal: lexically smallest itinerary using every ticket once (Hierholzer)</div>
    </div>
  );
}
