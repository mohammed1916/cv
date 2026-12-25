export default function OverviewVisual() {
  const nums = [1, 2, 3, 4];
  const left = [1, 1, 2, 6];
  const right = [24, 12, 8, 6];
  return (
    <div className="ov238" role="img" aria-label="Two passes: the left pass stores products of everything to each index's left, and the right pass multiplies in everything to its right">
      <style>{`
.ov238 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov238 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov238 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov238 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov238 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov238 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov238 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov238-hl 6s infinite; }
.ov238 .k0 { animation-delay: 0s; } .ov238 .k1 { animation-delay: 2s; } .ov238 .k2 { animation-delay: 4s; }
.ov238 .mv { fill: var(--primary); animation: ov238-hl 6s infinite; opacity: 0.35; }
.ov238-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov238-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov238-cap 6s infinite; }
.ov238-cap.k1 { animation-delay: 2s; } .ov238-cap.k2 { animation-delay: 4s; }
.ov238-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov238-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov238-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov238 .hl, .ov238 .mv, .ov238-cap { animation: none; }
  .ov238 .hl, .ov238 .mv { opacity: 1; }
  .ov238-caps { display: flex; flex-direction: column; }
  .ov238-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {nums.map((v, i) => <g key={"v" + i}><rect className="bx" x={20 + i * 84} y="6" width="56" height="34" rx="6" /><text className="tx" x={48 + i * 84} y="29">{v}</text></g>)}
        {left.map((v, i) => <g key={"l" + i}><rect className="hl k0" x={20 + i * 84} y="60" width="56" height="34" rx="6" /><text className="tx" x={48 + i * 84} y="83">{v}</text></g>)}
        {right.map((v, i) => <g key={"r" + i}><rect className="hl k1" x={20 + i * 84} y="112" width="56" height="34" rx="6" /><text className="tx" x={48 + i * 84} y="135">{v}</text></g>)}
      </svg>
      <div className="ov238-caps">
        <span className="ov238-cap">Left pass: prefix products 1, 1, 2, 6 (nothing to the left of index 0)</span>
        <span className="ov238-cap k1">Right pass: multiply in suffix products, giving 24, 12, 8, 6</span>
        <span className="ov238-cap k2">Each answer is its left prefix times its right suffix</span>
      </div>
      <div className="ov238-goal">Goal: products of all other values in O(n) time and no division</div>
    </div>
  );
}
