export default function OverviewVisual() {
  return (
    <div className="ov241" role="img" aria-label="Split 2*3+1 at each operator; each side gives its own values, and the results combine into the answer list">
      <style>{`
.ov241 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov241 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov241 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov241 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov241 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov241 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov241 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov241-hl 6s infinite; }
.ov241 .k0 { animation-delay: 0s; } .ov241 .k1 { animation-delay: 2s; } .ov241 .k2 { animation-delay: 4s; }
.ov241 .mv { fill: var(--primary); animation: ov241-hl 6s infinite; opacity: 0.35; }
.ov241-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov241-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov241-cap 6s infinite; }
.ov241-cap.k1 { animation-delay: 2s; } .ov241-cap.k2 { animation-delay: 4s; }
.ov241-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov241-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov241-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov241 .hl, .ov241 .mv, .ov241-cap { animation: none; }
  .ov241 .hl, .ov241 .mv { opacity: 1; }
  .ov241-caps { display: flex; flex-direction: column; }
  .ov241-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        <rect className="bx" x="130" y="6" width="120" height="30" rx="8" />
        <text className="tx" x="190" y="26">2 * 3 + 1</text>
        <line className="ln" x1="190" y1="36" x2="110" y2="70" />
        <line className="ln" x1="190" y1="36" x2="270" y2="70" />
        <rect className="hl k0" x="50" y="70" width="120" height="30" rx="8" />
        <text className="tx" x="110" y="90">2 * (3 + 1) = 8</text>
        <rect className="hl k1" x="210" y="70" width="120" height="30" rx="8" />
        <text className="tx" x="270" y="90">(2 * 3) + 1 = 7</text>
        <rect className="hl k2" x="110" y="120" width="160" height="30" rx="8" />
        <text className="tx" x="190" y="140">results: [7, 8]</text>
      </svg>
      <div className="ov241-caps">
        <span className="ov241-cap">Split at "*": 2 times the values of 3 + 1, which gives 8</span>
        <span className="ov241-cap k1">Split at "+": the values of 2 * 3 combined with 1, which gives 7</span>
        <span className="ov241-cap k2">Both splits are valid, so the answer list is [7, 8]</span>
      </div>
      <div className="ov241-goal">Goal: every value the expression can take under all groupings</div>
    </div>
  );
}
