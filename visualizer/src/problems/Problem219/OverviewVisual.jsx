export default function OverviewVisual() {
  const nums = [1, 4, 2, 4];
  return (
    <div className="ov219" role="img" aria-label="Keep a window of the last k indices; a repeated value inside the window is a duplicate">
      <style>{`
.ov219 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov219 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov219 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov219 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov219 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov219 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov219 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov219-hl 6s infinite; }
.ov219 .k0 { animation-delay: 0s; } .ov219 .k1 { animation-delay: 2s; } .ov219 .k2 { animation-delay: 4s; }
.ov219 .mv { fill: var(--primary); animation: ov219-hl 6s infinite; opacity: 0.35; }
.ov219-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov219-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov219-cap 6s infinite; }
.ov219-cap.k1 { animation-delay: 2s; } .ov219-cap.k2 { animation-delay: 4s; }
.ov219-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov219-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov219-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov219 .hl, .ov219 .mv, .ov219-cap { animation: none; }
  .ov219 .hl, .ov219 .mv { opacity: 1; }
  .ov219-caps { display: flex; flex-direction: column; }
  .ov219-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        <rect className="hl k0" x="78" y="2" width="170" height="50" rx="10" />
        {nums.map((v, i) => (
          <g key={i}>
            <rect className={"bx" + (i === 1 || i === 3 ? " " : "")} x={88 + i * 44} y="10" width="36" height="34" rx="6" />
            <text className="tx" x={106 + i * 44} y="33">{v}</text>
            <text className="dm" x={106 + i * 44} y="62">{"i" + i}</text>
          </g>
        ))}
        <rect className="hl k1" x="172" y="6" width="36" height="42" rx="6" />
        <rect className="hl k1" x="88" y="6" width="36" height="42" rx="6" />
        <text className="dm" x="190" y="100">window of size k = 2 looks back from i = 3</text>
      </svg>
      <div className="ov219-caps">
        <span className="ov219-cap">Window holds the values at i1 and i2 (4 and 2); 1 has already left</span>
        <span className="ov219-cap k1">The new 4 at i3 matches the 4 at i1: distance 2, which is at most k</span>
        <span className="ov219-cap k2">Return true: the duplicate is within distance k</span>
      </div>
      <div className="ov219-goal">Goal: detect equal values that sit at most k positions apart</div>
    </div>
  );
}
