export default function OverviewVisual() {
  const nums = [1, 2, 3, 3, 3];
  return (
    <div className="ov398" role="img" aria-label="Scan the array and keep one random index among the matches seen so far, replacing it with probability 1 over the match count">
      <style>{`
.ov398 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov398 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov398 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov398 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov398 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov398 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov398 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov398-hl 6s infinite; }
.ov398 .k0 { animation-delay: 0s; } .ov398 .k1 { animation-delay: 2s; } .ov398 .k2 { animation-delay: 4s; }
.ov398 .mv { fill: var(--primary); animation: ov398-hl 6s infinite; opacity: 0.35; }
.ov398-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov398-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov398-cap 6s infinite; }
.ov398-cap.k1 { animation-delay: 2s; } .ov398-cap.k2 { animation-delay: 4s; }
.ov398-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov398-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov398-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov398 .hl, .ov398 .mv, .ov398-cap { animation: none; }
  .ov398 .hl, .ov398 .mv { opacity: 1; }
  .ov398-caps { display: flex; flex-direction: column; }
  .ov398-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className={"bx" + (v === 3 ? " hl k" + (i < 3 ? 0 : i === 3 ? 1 : 2) : "")} x={10 + i * 66} y="20" width="54" height="36" rx="6" /><text className="tx" x={37 + i * 66} y="44">{v}</text><text className="dm" x={37 + i * 66} y="74">{"i" + i}</text></g>)}
        <text className="dm" x="190" y="110">target 3 appears at indices 2, 3, 4: each kept with chance 1/count</text>
      </svg>
      <div className="ov398-caps">
        <span className="ov398-cap">First match at index 2 is kept</span>
        <span className="ov398-cap k1">Second match at index 3 replaces it with probability 1/2</span>
        <span className="ov398-cap k2">Third match at index 4 replaces with probability 1/3: each match is equally likely</span>
      </div>
      <div className="ov398-goal">Goal: uniform random index of a target value in one pass without storing indices</div>
    </div>
  );
}
