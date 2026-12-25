export default function OverviewVisual() {
  const homes = [[0, 0], [0, 4], [2, 2]];
  const cell = (r, c) => [20 + c * 56, 12 + r * 40];
  return (
    <div className="ov296" role="img" aria-label="Rows and columns separate: the total distance is minimised at the median row and the median column of the homes">
      <style>{`
.ov296 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov296 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov296 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov296 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov296 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov296 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov296 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov296-hl 6s infinite; }
.ov296 .k0 { animation-delay: 0s; } .ov296 .k1 { animation-delay: 2s; } .ov296 .k2 { animation-delay: 4s; }
.ov296 .mv { fill: var(--primary); animation: ov296-hl 6s infinite; opacity: 0.35; }
.ov296-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov296-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov296-cap 6s infinite; }
.ov296-cap.k1 { animation-delay: 2s; } .ov296-cap.k2 { animation-delay: 4s; }
.ov296-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov296-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov296-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov296 .hl, .ov296 .mv, .ov296-cap { animation: none; }
  .ov296 .hl, .ov296 .mv { opacity: 1; }
  .ov296-caps { display: flex; flex-direction: column; }
  .ov296-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => <rect key={r + "-" + c} className="bx" x={cell(r, c)[0]} y={cell(r, c)[1]} width="48" height="32" rx="4" />))}
        {homes.map(([r, c], i) => <circle key={"h" + i} className="hl k0" cx={cell(r, c)[0] + 24} cy={cell(r, c)[1] + 16} r="9" />)}
        <rect className="hl k2" x={cell(0, 2)[0]} y={cell(0, 2)[1]} width="48" height="32" rx="4" />
        <text className="dm" x="190" y="142">median row 0, median column 2: total 2 + 4 = 6</text>
      </svg>
      <div className="ov296-caps">
        <span className="ov296-cap">Homes sit at (0,0), (0,4) and (2,2): rows 0, 0, 2 have median 0</span>
        <span className="ov296-cap k1">Columns 0, 4, 2 have median 2: meet at row 0, column 2</span>
        <span className="ov296-cap k2">Total walking distance is 6, the least possible</span>
      </div>
      <div className="ov296-goal">Goal: minimum total Manhattan distance to meet, from the median in each axis</div>
    </div>
  );
}
