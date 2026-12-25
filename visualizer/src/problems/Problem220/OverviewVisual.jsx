export default function OverviewVisual() {
  const nums = [1, 6, 2, 9];
  return (
    <div className="ov220" role="img" aria-label="Keep a window of recent values; a new value is compared with window values whose difference is at most t">
      <style>{`
.ov220 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov220 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov220 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov220 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov220 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov220 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov220 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov220-hl 6s infinite; }
.ov220 .k0 { animation-delay: 0s; } .ov220 .k1 { animation-delay: 2s; } .ov220 .k2 { animation-delay: 4s; }
.ov220 .mv { fill: var(--primary); animation: ov220-hl 6s infinite; opacity: 0.35; }
.ov220-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov220-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov220-cap 6s infinite; }
.ov220-cap.k1 { animation-delay: 2s; } .ov220-cap.k2 { animation-delay: 4s; }
.ov220-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov220-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov220-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov220 .hl, .ov220 .mv, .ov220-cap { animation: none; }
  .ov220 .hl, .ov220 .mv { opacity: 1; }
  .ov220-caps { display: flex; flex-direction: column; }
  .ov220-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 140">
        {nums.map((v, i) => (
          <g key={i}>
            <rect className={"bx" + (i === 2 ? " " : "")} x={12 + i * 60} y="16" width="46" height="34" rx="6" />
            <text className="tx" x={35 + i * 60} y="39">{v}</text>
          </g>
        ))}
        <rect className="hl k0" x="6" y="10" width="110" height="46" rx="10" />
        <rect className="hl k1" x="6" y="10" width="170" height="46" rx="10" />
        <rect className="hl k2" x="126" y="10" width="50" height="46" rx="8" />
        <text className="dm" x="190" y="90">window of size k = 2 before index 2</text>
        <text className="dm" x="190" y="110">|2 - 1| = 1 is at most t = 1, so true</text>
      </svg>
      <div className="ov220-caps">
        <span className="ov220-cap">Window holds 1 and 6; the gap 5 is more than t, so nothing matches</span>
        <span className="ov220-cap k1">Compare the new 2 with the window: |2 - 1| = 1 fits the bound t = 1</span>
        <span className="ov220-cap k2">Return true: indices are within k and values within t</span>
      </div>
      <div className="ov220-goal">Goal: find two indices within k of each other whose values are within t</div>
    </div>
  );
}
