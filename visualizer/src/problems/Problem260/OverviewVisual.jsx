export default function OverviewVisual() {
  const nums = [1, 2, 1, 3, 2, 5];
  return (
    <div className="ov260" role="img" aria-label="XOR all values to get a XOR b; the lowest set bit splits the values into two groups that each hide one of the answers">
      <style>{`
.ov260 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov260 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov260 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov260 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov260 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov260 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov260 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov260-hl 6s infinite; }
.ov260 .k0 { animation-delay: 0s; } .ov260 .k1 { animation-delay: 2s; } .ov260 .k2 { animation-delay: 4s; }
.ov260 .mv { fill: var(--primary); animation: ov260-hl 6s infinite; opacity: 0.35; }
.ov260-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov260-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov260-cap 6s infinite; }
.ov260-cap.k1 { animation-delay: 2s; } .ov260-cap.k2 { animation-delay: 4s; }
.ov260-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov260-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov260-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov260 .hl, .ov260 .mv, .ov260-cap { animation: none; }
  .ov260 .hl, .ov260 .mv { opacity: 1; }
  .ov260-caps { display: flex; flex-direction: column; }
  .ov260-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={8 + i * 60} y="8" width="48" height="32" rx="6" /><text className="tx" x={32 + i * 60} y="30">{v}</text></g>)}
        <rect className="hl k0" x="8" y="48" width="360" height="30" rx="8" />
        <text className="tx" x="190" y="68">XOR all = 3 xor 5 = 6 (binary 110)</text>
        <rect className="hl k1" x="8" y="84" width="170" height="30" rx="8" />
        <text className="dm" x="90" y="104">bit 2 (value 2) is set: group A</text>
        <rect className="hl k2" x="200" y="84" width="168" height="30" rx="8" />
        <text className="dm" x="284" y="104">bit 2 not set: group B</text>
        <text className="dm" x="190" y="138">XOR within each group leaves 3 and 5</text>
      </svg>
      <div className="ov260-caps">
        <span className="ov260-cap">XOR of every value gives 3 xor 5 = 6, because the pairs cancel</span>
        <span className="ov260-cap k1">The lowest set bit of 6 is 2; split the values by whether that bit is set</span>
        <span className="ov260-cap k2">Each group holds one single number, so XOR each group to get 3 and 5</span>
      </div>
      <div className="ov260-goal">Goal: the two non-repeating values in O(n) time and O(1) extra space</div>
    </div>
  );
}
