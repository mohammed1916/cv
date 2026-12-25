export default function OverviewVisual() {
  const grid = [[0, 0, 0, 0], [0, 1, 1, 0], [0, 1, 0, 0], [0, 0, 0, 0]];
  return (
    <div className="ov302" role="img" aria-label="Black pixels are connected, so the smallest rectangle is set by the top, bottom, left and right extremes of the black cells">
      <style>{`
.ov302 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov302 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov302 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov302 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov302 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov302 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov302 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov302-hl 6s infinite; }
.ov302 .k0 { animation-delay: 0s; } .ov302 .k1 { animation-delay: 2s; } .ov302 .k2 { animation-delay: 4s; }
.ov302 .mv { fill: var(--primary); animation: ov302-hl 6s infinite; opacity: 0.35; }
.ov302-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov302-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov302-cap 6s infinite; }
.ov302-cap.k1 { animation-delay: 2s; } .ov302-cap.k2 { animation-delay: 4s; }
.ov302-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov302-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov302-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov302 .hl, .ov302 .mv, .ov302-cap { animation: none; }
  .ov302 .hl, .ov302 .mv { opacity: 1; }
  .ov302-caps { display: flex; flex-direction: column; }
  .ov302-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {grid.map((row, r) => row.map((v, c) => <rect key={r + "-" + c} className={v ? "hl k1" : "bx"} x={20 + c * 40} y={14 + r * 40} width="36" height="36" rx="4" />))}
        <rect className="hl k2" x="16" y="10" width="124" height="116" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dm" x="250" y="60">top row 1, bottom row 2</text>
        <text className="dm" x="250" y="80">left col 1, right col 2</text>
      </svg>
      <div className="ov302-caps">
        <span className="ov302-cap">Scan the black cells: the highest row with black is row 1</span>
        <span className="ov302-cap k1">The leftmost and rightmost black columns are 1 and 2</span>
        <span className="ov302-cap k2">Rectangle from (1,1) to (2,2): area 2 x 2 = 4</span>
      </div>
      <div className="ov302-goal">Goal: area of the smallest rectangle covering all black pixels, with the binary search over each edge</div>
    </div>
  );
}
