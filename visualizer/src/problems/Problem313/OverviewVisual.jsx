export default function OverviewVisual() {
  const seq = [1, 2, 4, 7, 8];
  return (
    <div className="ov313" role="img" aria-label="Each prime keeps a pointer into the sequence; the smallest product proposed becomes the next term, and every prime that proposed it moves its pointer on">
      <style>{`
.ov313 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov313 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov313 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov313 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov313 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov313 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov313 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov313-hl 6s infinite; }
.ov313 .k0 { animation-delay: 0s; } .ov313 .k1 { animation-delay: 2s; } .ov313 .k2 { animation-delay: 4s; }
.ov313 .mv { fill: var(--primary); animation: ov313-hl 6s infinite; opacity: 0.35; }
.ov313-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov313-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov313-cap 6s infinite; }
.ov313-cap.k1 { animation-delay: 2s; } .ov313-cap.k2 { animation-delay: 4s; }
.ov313-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov313-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov313-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov313 .hl, .ov313 .mv, .ov313-cap { animation: none; }
  .ov313 .hl, .ov313 .mv { opacity: 1; }
  .ov313-caps { display: flex; flex-direction: column; }
  .ov313-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {seq.map((v, i) => <g key={i}><rect className={"bx" + (i === 3 ? " hl k2" : "")} x={10 + i * 66} y="14" width="54" height="34" rx="6" /><text className="tx" x={37 + i * 66} y="37">{v}</text></g>)}
        <rect className="hl k0" x="10" y="8" width="130" height="46" rx="8" />
        <text className="dm" x="20" y="72">prime 2 proposes 2 × 4 = 8</text>
        <text className="dm" x="20" y="92">prime 7 proposes 7 × 2 = 14</text>
        <text className="dm" x="190" y="122">smallest proposal 8 becomes the next term</text>
      </svg>
      <div className="ov313-caps">
        <span className="ov313-cap">Prime 2 pointer is at 2; its next proposal is 2 × 4 = 8</span>
        <span className="ov313-cap k1">Prime 7 proposes 7 × 2 = 14; the smaller one wins</span>
        <span className="ov313-cap k2">Next term 8 is taken; prime 2 moves on, and the sequence grows</span>
      </div>
      <div className="ov313-goal">Goal: n-th super ugly number with k primes in O(nk)</div>
    </div>
  );
}
