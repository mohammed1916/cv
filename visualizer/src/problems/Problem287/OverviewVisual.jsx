export default function OverviewVisual() {
  const nums = [1, 3, 4, 2, 2];
  const pos = [[30, 60], [100, 60], [170, 60], [240, 60], [310, 60]];
  return (
    <div className="ov287" role="img" aria-label="Treat each index as a pointer to its value; a duplicate makes two paths meet, so a slow and a fast walker meet inside the loop and the entry is the duplicate">
      <style>{`
.ov287 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov287 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov287 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov287 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov287 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov287 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov287 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov287-hl 6s infinite; }
.ov287 .k0 { animation-delay: 0s; } .ov287 .k1 { animation-delay: 2s; } .ov287 .k2 { animation-delay: 4s; }
.ov287 .mv { fill: var(--primary); animation: ov287-hl 6s infinite; opacity: 0.35; }
.ov287-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov287-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov287-cap 6s infinite; }
.ov287-cap.k1 { animation-delay: 2s; } .ov287-cap.k2 { animation-delay: 4s; }
.ov287-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov287-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov287-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov287 .hl, .ov287 .mv, .ov287-cap { animation: none; }
  .ov287 .hl, .ov287 .mv { opacity: 1; }
  .ov287-caps { display: flex; flex-direction: column; }
  .ov287-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={pos[i][0] - 20} y={pos[i][1] - 18} width="40" height="36" rx="6" /><text className="tx" x={pos[i][0]} y={pos[i][1] + 5}>{v}</text><text className="dm" x={pos[i][0]} y={pos[i][1] + 34}>{"i" + i}</text></g>)}
        <rect className="hl k0" x="12" y="30" width="60" height="60" rx="8" />
        <rect className="hl k1" x="152" y="30" width="60" height="60" rx="8" />
        <rect className="hl k2" x="222" y="30" width="60" height="60" rx="8" />
        <text className="dm" x="190" y="130">slow and fast meet inside the loop 2 → 4 → 2; the entry is 2</text>
      </svg>
      <div className="ov287-caps">
        <span className="ov287-cap">Slow moves one step, fast two: they start at index 0 and begin walking the jumps</span>
        <span className="ov287-cap k1">They meet inside the cycle formed by the duplicate value</span>
        <span className="ov287-cap k2">Reset one pointer to the start: stepping one at a time, they meet at value 2</span>
      </div>
      <div className="ov287-goal">Goal: find the duplicate in O(n) time and O(1) extra space without changing the array</div>
    </div>
  );
}
