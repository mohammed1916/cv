export default function OverviewVisual() {
  const nums = [-2, 0, 1, 3];
  return (
    <div className="ov259" role="img" aria-label="Sort the values, fix the first one, then move two pointers inward; when the sum is below the target every index between them also works">
      <style>{`
.ov259 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov259 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov259 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov259 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov259 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov259 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov259 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov259-hl 6s infinite; }
.ov259 .k0 { animation-delay: 0s; } .ov259 .k1 { animation-delay: 2s; } .ov259 .k2 { animation-delay: 4s; }
.ov259 .mv { fill: var(--primary); animation: ov259-hl 6s infinite; opacity: 0.35; }
.ov259-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov259-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov259-cap 6s infinite; }
.ov259-cap.k1 { animation-delay: 2s; } .ov259-cap.k2 { animation-delay: 4s; }
.ov259-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov259-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov259-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov259 .hl, .ov259 .mv, .ov259-cap { animation: none; }
  .ov259 .hl, .ov259 .mv { opacity: 1; }
  .ov259-caps { display: flex; flex-direction: column; }
  .ov259-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={20 + i * 84} y="20" width="60" height="34" rx="6" /><text className="tx" x={50 + i * 84} y="43">{v}</text></g>)}
        <rect className="hl k0" x="20" y="14" width="60" height="46" rx="8" />
        <rect className="hl k1" x="188" y="14" width="60" height="46" rx="8" />
        <rect className="hl k2" x="272" y="14" width="60" height="46" rx="8" />
        <text className="dm" x="190" y="92">fixed -2; pointers at 0 and 3 give sum 1 (&lt; 2)</text>
        <text className="dm" x="190" y="112">so every index from 0 up to 3 counts: 2 triplets</text>
      </svg>
      <div className="ov259-caps">
        <span className="ov259-cap">Fix -2; the pointers start at 0 and 3: sum 1 is below target 2</span>
        <span className="ov259-cap k1">Sum below target: all 3 - 0 = 2 indices between them form valid triplets with -2, count 2</span>
        <span className="ov259-cap k2">Move the right pointer inward and repeat; the total is the answer</span>
      </div>
      <div className="ov259-goal">Goal: count triplets with sum below target in O(n²) after sorting</div>
    </div>
  );
}
