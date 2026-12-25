export default function OverviewVisual() {
  const states = [["+ + + +", "- - + +"], ["+ - - +", "+ + - -"]];
  return (
    <div className="ov293" role="img" aria-label="Flipping means turning one adjacent pair of plus signs into minus signs; every position has its own set of next states">
      <style>{`
.ov293 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov293 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov293 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov293 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov293 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov293 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov293 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov293-hl 6s infinite; }
.ov293 .k0 { animation-delay: 0s; } .ov293 .k1 { animation-delay: 2s; } .ov293 .k2 { animation-delay: 4s; }
.ov293 .mv { fill: var(--primary); animation: ov293-hl 6s infinite; opacity: 0.35; }
.ov293-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov293-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov293-cap 6s infinite; }
.ov293-cap.k1 { animation-delay: 2s; } .ov293-cap.k2 { animation-delay: 4s; }
.ov293-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov293-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov293-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov293 .hl, .ov293 .mv, .ov293-cap { animation: none; }
  .ov293 .hl, .ov293 .mv { opacity: 1; }
  .ov293-caps { display: flex; flex-direction: column; }
  .ov293-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {states.map((s, i) => <g key={i}>{[0, 1].map(j => <text key={j} className="tx" x={100 + j * 150} y={34 + i * 50}>{s[j]}</text>)}</g>)}
        <rect className="hl k0" x="70" y="12" width="70" height="30" rx="8" />
        <rect className="hl k1" x="60" y="60" width="64" height="30" rx="8" />
        <text className="dm" x="190" y="112">each adjacent pair "++" can be flipped to "--"</text>
      </svg>
      <div className="ov293-caps">
        <span className="ov293-cap">From "++++" the first flip gives "--++"</span>
        <span className="ov293-cap k1">Flipping the middle pair gives "+--+"</span>
        <span className="ov293-cap k2">Every valid flip is one of these: enumerate them all</span>
      </div>
      <div className="ov293-goal">Goal: list the next game states for the flip game</div>
    </div>
  );
}
