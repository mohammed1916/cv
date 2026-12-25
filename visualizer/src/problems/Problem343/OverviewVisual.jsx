export default function OverviewVisual() {
  const parts = [3, 3, 4];
  return (
    <div className="ov343" role="img" aria-label="Split n into parts; each part is either kept or used in its best form, so dp[i] tries every first piece j and reuses dp for the rest">
      <style>{`
.ov343 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov343 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov343 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov343 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov343 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov343 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov343 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov343-hl 6s infinite; }
.ov343 .k0 { animation-delay: 0s; } .ov343 .k1 { animation-delay: 2s; } .ov343 .k2 { animation-delay: 4s; }
.ov343 .mv { fill: var(--primary); animation: ov343-hl 6s infinite; opacity: 0.35; }
.ov343-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov343-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov343-cap 6s infinite; }
.ov343-cap.k1 { animation-delay: 2s; } .ov343-cap.k2 { animation-delay: 4s; }
.ov343-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov343-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov343-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov343 .hl, .ov343 .mv, .ov343-cap { animation: none; }
  .ov343 .hl, .ov343 .mv { opacity: 1; }
  .ov343-caps { display: flex; flex-direction: column; }
  .ov343-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {parts.map((p, i) => <g key={i}>{Array.from({ length: p }, (_, j) => <rect key={j} className={"bx hl k" + i} x={20 + i * 120 + j * 26} y="24" width="22" height="34" rx="4" />)}</g>)}
        <text className="dm" x="190" y="92">10 = 3 + 3 + 4, product 3 × 3 × 4 = 36</text>
      </svg>
      <div className="ov343-caps">
        <span className="ov343-cap">Split 10 into pieces; the best pieces for a product are 3s and a 4</span>
        <span className="ov343-cap k1">The first piece 3 gives dp of the rest, and the product grows</span>
        <span className="ov343-cap k2">The combination 3 + 3 + 4 gives 36, the maximum for n = 10</span>
      </div>
      <div className="ov343-goal">Goal: maximum product of positive integers summing to n, with at least two parts</div>
    </div>
  );
}
