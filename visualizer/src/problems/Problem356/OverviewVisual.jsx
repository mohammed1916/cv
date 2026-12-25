export default function OverviewVisual() {
  const pts = [[1, 1], [-1, 1], [0, 3]];
  return (
    <div className="ov356" role="img" aria-label="All points must mirror across one vertical line; that line sits at the midpoint of the smallest and largest x, so each point needs a partner with the same y">
      <style>{`
.ov356 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov356 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov356 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov356 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov356 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov356 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov356 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov356-hl 6s infinite; }
.ov356 .k0 { animation-delay: 0s; } .ov356 .k1 { animation-delay: 2s; } .ov356 .k2 { animation-delay: 4s; }
.ov356 .mv { fill: var(--primary); animation: ov356-hl 6s infinite; opacity: 0.35; }
.ov356-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov356-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov356-cap 6s infinite; }
.ov356-cap.k1 { animation-delay: 2s; } .ov356-cap.k2 { animation-delay: 4s; }
.ov356-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov356-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov356-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov356 .hl, .ov356 .mv, .ov356-cap { animation: none; }
  .ov356 .hl, .ov356 .mv { opacity: 1; }
  .ov356-caps { display: flex; flex-direction: column; }
  .ov356-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        <line className="ln" x1="190" y1="10" x2="190" y2="140" strokeDasharray="4 4" />
        {pts.map(([x, y], i) => <circle key={i} className="bx" cx={190 + x * 60} cy={130 - y * 30} r="8" />)}
        <text className="dm" x="190" y="152">mirror line x = (min + max) / 2 = 0</text>
      </svg>
      <div className="ov356-caps">
        <span className="ov356-cap">Smallest x is -1 and largest is 1: the mirror line is x = 0</span>
        <span className="ov356-cap k1">The point (1, 1) has a partner (-1, 1) with the same y</span>
        <span className="ov356-cap k2">The point (0, 3) sits on the line, so it mirrors to itself: return true</span>
      </div>
      <div className="ov356-goal">Goal: is there a vertical line that reflects the point set onto itself?</div>
    </div>
  );
}
