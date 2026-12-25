export default function OverviewVisual() {
  const houses = [4, 1, 3, 2, 5];
  return (
    <div className="ov213" role="img" aria-label="Five houses in a ring: plan A skips the first house, plan B skips the last, and the better total wins">
      <style>{`
.ov213 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov213 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov213 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov213 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov213 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov213 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov213 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov213-hl 6s infinite; }
.ov213 .k0 { animation-delay: 0s; } .ov213 .k1 { animation-delay: 2s; } .ov213 .k2 { animation-delay: 4s; }
.ov213 .mv { fill: var(--primary); animation: ov213-hl 6s infinite; opacity: 0.35; }
.ov213-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov213-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov213-cap 6s infinite; }
.ov213-cap.k1 { animation-delay: 2s; } .ov213-cap.k2 { animation-delay: 4s; }
.ov213-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov213-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov213-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov213 .hl, .ov213 .mv, .ov213-cap { animation: none; }
  .ov213 .hl, .ov213 .mv { opacity: 1; }
  .ov213-caps { display: flex; flex-direction: column; }
  .ov213-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 370 150">
        <path className="ln" strokeDasharray="4 4" d="M 345 92 Q 185 140 25 92" />
        <rect className="hl k0" x="85" y="22" width="250" height="56" rx="10" />
        <rect className="hl k1" x="18" y="22" width="250" height="56" rx="10" />
        {houses.map((v, i) => (
          <g key={i}>
            <rect className="bx" x={22 + i * 70} y="30" width="56" height="40" rx="8" />
            <text className="tx" x={50 + i * 70} y="56">{v}</text>
            <text className="dm" x={50 + i * 70} y="90">{"H" + i}</text>
          </g>
        ))}
        <text className="dm" x="185" y="128">H4 and H0 are neighbours on the ring</text>
      </svg>
      <div className="ov213-caps">
        <span className="ov213-cap">Plan A: skip H0 and rob H1 to H4 (1, 3, 2, 5) gives 8</span>
        <span className="ov213-cap k1">Plan B: skip H4 and rob H0 to H3 (4, 1, 3, 2) gives 7</span>
        <span className="ov213-cap k2">Keep the larger plan: 8</span>
      </div>
      <div className="ov213-goal">Goal: best loot when H0 and H4 cannot both be robbed</div>
    </div>
  );
}
