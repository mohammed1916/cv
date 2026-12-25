export default function OverviewVisual() {
  const jugs = [[3, 2], [5, 3]];
  return (
    <div className="ov365" role="img" aria-label="Two jugs can measure z only if z fits in their total and is a multiple of the gcd of the two sizes; the state search checks this on small cases">
      <style>{`
.ov365 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov365 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov365 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov365 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov365 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov365 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov365 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov365-hl 6s infinite; }
.ov365 .k0 { animation-delay: 0s; } .ov365 .k1 { animation-delay: 2s; } .ov365 .k2 { animation-delay: 4s; }
.ov365 .mv { fill: var(--primary); animation: ov365-hl 6s infinite; opacity: 0.35; }
.ov365-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov365-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov365-cap 6s infinite; }
.ov365-cap.k1 { animation-delay: 2s; } .ov365-cap.k2 { animation-delay: 4s; }
.ov365-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov365-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov365-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov365 .hl, .ov365 .mv, .ov365-cap { animation: none; }
  .ov365 .hl, .ov365 .mv { opacity: 1; }
  .ov365-caps { display: flex; flex-direction: column; }
  .ov365-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {jugs.map((j, i) => <g key={i}><rect className="bx" x={40 + i * 150} y="20" width="70" height="90" rx="8" /><rect className="hl k" x={40 + i * 150} y={110 - j[1] * 18} width="70" height={j[1] * 18} rx="6" /><text className="tx" x={75 + i * 150} y="140">{j[0] + " gal"}</text></g>)}
        <text className="dm" x="190" y="152">target 4 = 1 + 3 : gcd(3,5)=1 divides 4 and 4 ≤ 8</text>
      </svg>
      <div className="ov365-caps">
        <span className="ov365-cap">Fill the 5-gallon jug, pour into the 3-gallon jug until full, leaving 2 in the big one</span>
        <span className="ov365-cap k1">Empty the small jug and move the 2 across; refill the big jug to 5</span>
        <span className="ov365-cap k2">Pour into the small jug: 1 remains in the big jug; the 4 gallons are measured</span>
      </div>
      <div className="ov365-goal">Goal: can the two jugs measure exactly z gallons?</div>
    </div>
  );
}
