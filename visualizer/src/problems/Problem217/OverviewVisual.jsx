export default function OverviewVisual() {
  const nums = [4, 1, 7, 4];
  return (
    <div className="ov217" role="img" aria-label="Scan nums while adding each value to a set; the second 4 is already in the set">
      <style>{`
.ov217 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov217 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov217 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov217 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov217 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov217 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov217 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov217-hl 6s infinite; }
.ov217 .k0 { animation-delay: 0s; } .ov217 .k1 { animation-delay: 2s; } .ov217 .k2 { animation-delay: 4s; }
.ov217 .mv { fill: var(--primary); animation: ov217-hl 6s infinite; opacity: 0.35; }
.ov217-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov217-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov217-cap 6s infinite; }
.ov217-cap.k1 { animation-delay: 2s; } .ov217-cap.k2 { animation-delay: 4s; }
.ov217-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov217-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov217-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov217 .hl, .ov217 .mv, .ov217-cap { animation: none; }
  .ov217 .hl, .ov217 .mv { opacity: 1; }
  .ov217-caps { display: flex; flex-direction: column; }
  .ov217-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => (
          <g key={i}>
            <rect className={"bx" + (i === 3 ? " hl k1" : "")} x={10 + i * 56} y="6" width="44" height="34" rx="6" />
            <text className="tx" x={32 + i * 56} y="29">{v}</text>
          </g>
        ))}
        <rect className="hl k0" x="20" y="60" width="150" height="50" rx="10" />
        <text className="tx" x="95" y="90">set: 4, 1, 7</text>
        <rect className="hl k2" x="200" y="60" width="160" height="50" rx="10" />
        <text className="tx" x="280" y="90">return true</text>
        <text className="dm" x="190" y="132">the set holds every value seen so far</text>
      </svg>
      <div className="ov217-caps">
        <span className="ov217-cap">Add 4, 1 and 7 to the set; each is new</span>
        <span className="ov217-cap k1">The next 4 is already in the set, so a duplicate exists</span>
        <span className="ov217-cap k2">Stop early and return true</span>
      </div>
      <div className="ov217-goal">Goal: return true as soon as any value repeats</div>
    </div>
  );
}
