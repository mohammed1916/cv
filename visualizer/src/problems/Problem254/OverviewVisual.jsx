export default function OverviewVisual() {
  return (
    <div className="ov254" role="img" aria-label="Try each factor from small to large; a factor that divides the remaining value starts a branch, and a branch is recorded when its remainder is itself a factor">
      <style>{`
.ov254 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov254 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov254 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov254 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov254 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov254 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov254 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov254-hl 6s infinite; }
.ov254 .k0 { animation-delay: 0s; } .ov254 .k1 { animation-delay: 2s; } .ov254 .k2 { animation-delay: 4s; }
.ov254 .mv { fill: var(--primary); animation: ov254-hl 6s infinite; opacity: 0.35; }
.ov254-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov254-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov254-cap 6s infinite; }
.ov254-cap.k1 { animation-delay: 2s; } .ov254-cap.k2 { animation-delay: 4s; }
.ov254-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov254-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov254-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov254 .hl, .ov254 .mv, .ov254-cap { animation: none; }
  .ov254 .hl, .ov254 .mv { opacity: 1; }
  .ov254-caps { display: flex; flex-direction: column; }
  .ov254-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        <rect className="bx" x="140" y="6" width="100" height="30" rx="8" />
        <text className="tx" x="190" y="26">n = 12</text>
        <line className="ln" x1="190" y1="36" x2="90" y2="70" />
        <line className="ln" x1="190" y1="36" x2="290" y2="70" />
        <rect className="hl k0" x="30" y="70" width="120" height="30" rx="8" />
        <text className="tx" x="90" y="90">2 x (remaining 6)</text>
        <rect className="hl k1" x="230" y="70" width="120" height="30" rx="8" />
        <text className="tx" x="290" y="90">3 x (remaining 4)</text>
        <rect className="hl k2" x="60" y="120" width="260" height="36" rx="8" />
        <text className="tx" x="190" y="143">[2, 6]  [2, 2, 3]  [3, 4]</text>
      </svg>
      <div className="ov254-caps">
        <span className="ov254-cap">Factor 2 divides 12: the rest is 6, which becomes [2, 6] and the deeper [2, 2, 3]</span>
        <span className="ov254-cap k1">Factor 3 divides 12: the rest is 4, which gives [3, 4]</span>
        <span className="ov254-cap k2">Every branch that reaches a factor pair is recorded in the answer list</span>
      </div>
      <div className="ov254-goal">Goal: all multiplicative breakdowns of n, each in non-decreasing order</div>
    </div>
  );
}
