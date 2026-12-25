export default function OverviewVisual() {
  const prev = [[1, 2, 4], [3, 5, 6]];
  return (
    <div className="ov265" role="img" aria-label="Each colour takes the cheapest previous colour that differs from it, keeping only the two smallest totals from the last house">
      <style>{`
.ov265 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov265 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov265 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov265 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov265 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov265 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov265 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov265-hl 6s infinite; }
.ov265 .k0 { animation-delay: 0s; } .ov265 .k1 { animation-delay: 2s; } .ov265 .k2 { animation-delay: 4s; }
.ov265 .mv { fill: var(--primary); animation: ov265-hl 6s infinite; opacity: 0.35; }
.ov265-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov265-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov265-cap 6s infinite; }
.ov265-cap.k1 { animation-delay: 2s; } .ov265-cap.k2 { animation-delay: 4s; }
.ov265-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov265-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov265-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov265 .hl, .ov265 .mv, .ov265-cap { animation: none; }
  .ov265 .hl, .ov265 .mv { opacity: 1; }
  .ov265-caps { display: flex; flex-direction: column; }
  .ov265-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {prev.map((r, i) => r.map((v, c) => <g key={i + "-" + c}><rect className={"bx" + (c === 0 ? " hl k0" : "")} x={40 + c * 90} y={12 + i * 40} width="72" height="32" rx="6" /><text className="tx" x={76 + c * 90} y={33 + i * 40}>{v}</text></g>))}
        <rect className="hl k1" x="40" y="92" width="72" height="32" rx="6" />
        <text className="tx" x="76" y="113">2 + 1 = 3</text>
        <rect className="hl k2" x="130" y="92" width="72" height="32" rx="6" />
        <text className="dm" x="250" y="113">two smallest kept, not a full scan</text>
      </svg>
      <div className="ov265-caps">
        <span className="ov265-cap">Colour 1 on the new house: cheapest previous colour that is not colour 1 is 2 or 3</span>
        <span className="ov265-cap k1">With two smallest totals stored, each colour costs one comparison</span>
        <span className="ov265-cap k2">Repeat for each house; the minimum of the final row is the answer</span>
      </div>
      <div className="ov265-goal">Goal: minimum cost for k colours in O(n k) time</div>
    </div>
  );
}
