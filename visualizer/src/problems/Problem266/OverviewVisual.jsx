export default function OverviewVisual() {
  const letters = ["a", "a", "b", "b", "c"];
  return (
    <div className="ov266" role="img" aria-label="Toggle each letter in a set as it is read; a palindrome allows at most one letter left unpaired, the centre">
      <style>{`
.ov266 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov266 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov266 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov266 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov266 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov266 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov266 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov266-hl 6s infinite; }
.ov266 .k0 { animation-delay: 0s; } .ov266 .k1 { animation-delay: 2s; } .ov266 .k2 { animation-delay: 4s; }
.ov266 .mv { fill: var(--primary); animation: ov266-hl 6s infinite; opacity: 0.35; }
.ov266-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov266-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov266-cap 6s infinite; }
.ov266-cap.k1 { animation-delay: 2s; } .ov266-cap.k2 { animation-delay: 4s; }
.ov266-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov266-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov266-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov266 .hl, .ov266 .mv, .ov266-cap { animation: none; }
  .ov266 .hl, .ov266 .mv { opacity: 1; }
  .ov266-caps { display: flex; flex-direction: column; }
  .ov266-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {letters.map((c, i) => <g key={i}><rect className="bx" x={10 + i * 70} y="10" width="54" height="34" rx="6" /><text className="tx" x={37 + i * 70} y="33">{c}</text></g>)}
        <rect className="hl k0" x="10" y="4" width="340" height="50" rx="8" />
        <rect className="hl k1" x="290" y="4" width="54" height="50" rx="8" />
        <text className="dm" x="190" y="84">set after the reads: {"{c}"}</text>
        <rect className="hl k2" x="120" y="96" width="140" height="30" rx="8" />
        <text className="tx" x="190" y="116">one left: palindrome</text>
      </svg>
      <div className="ov266-caps">
        <span className="ov266-cap">Each a or b is toggled on and then off, so pairs cancel out</span>
        <span className="ov266-cap k1">Only c stays in the set; a second letter would break the palindrome</span>
        <span className="ov266-cap k2">One unpaired letter is allowed in the centre: palindrome permutation exists</span>
      </div>
      <div className="ov266-goal">Goal: can the letters be rearranged into a palindrome?</div>
    </div>
  );
}
