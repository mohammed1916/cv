export default function OverviewVisual() {
  const log = [["get", "0"], ["get", "1"], ["get", "2"], ["release", "1"], ["get", "1"]];
  return (
    <div className="ov379" role="img" aria-label="Keep a pool of free numbers: get takes a released number first, otherwise the next fresh one; release puts a number back into the pool">
      <style>{`
.ov379 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov379 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov379 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov379 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov379 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov379 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov379 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov379-hl 6s infinite; }
.ov379 .k0 { animation-delay: 0s; } .ov379 .k1 { animation-delay: 2s; } .ov379 .k2 { animation-delay: 4s; }
.ov379 .mv { fill: var(--primary); animation: ov379-hl 6s infinite; opacity: 0.35; }
.ov379-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov379-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov379-cap 6s infinite; }
.ov379-cap.k1 { animation-delay: 2s; } .ov379-cap.k2 { animation-delay: 4s; }
.ov379-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov379-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov379-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov379 .hl, .ov379 .mv, .ov379-cap { animation: none; }
  .ov379 .hl, .ov379 .mv { opacity: 1; }
  .ov379-caps { display: flex; flex-direction: column; }
  .ov379-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {log.map((e, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i < 3 ? 0 : i === 3 ? 1 : 2)} x={10 + i * 72} y="24" width="62" height="44" rx="8" /><text className="dm" x={41 + i * 72} y="40">{e[0]}</text><text className="tx" x={41 + i * 72} y="58">{e[1]}</text></g>)}
        <text className="dm" x="190" y="100">released 1 goes back to the pool and is handed out again</text>
      </svg>
      <div className="ov379-caps">
        <span className="ov379-cap">get returns 0, 1, then 2: fresh numbers from the counter</span>
        <span className="ov379-cap k1">release puts 1 back into the pool of free numbers</span>
        <span className="ov379-cap k2">The next get returns 1 first, before any new number</span>
      </div>
      <div className="ov379-goal">Goal: phone directory with O(1) get, release and check</div>
    </div>
  );
}
