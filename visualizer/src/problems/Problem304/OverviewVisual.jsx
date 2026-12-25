export default function OverviewVisual() {
  return (
    <div className="ov304" role="img" aria-label="Precompute the sum of each top-left block; a rectangle is the big block minus the strip above and the strip to the left, plus back the shared corner">
      <style>{`
.ov304 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov304 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov304 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov304 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov304 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov304 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov304 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov304-hl 6s infinite; }
.ov304 .k0 { animation-delay: 0s; } .ov304 .k1 { animation-delay: 2s; } .ov304 .k2 { animation-delay: 4s; }
.ov304 .mv { fill: var(--primary); animation: ov304-hl 6s infinite; opacity: 0.35; }
.ov304-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov304-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov304-cap 6s infinite; }
.ov304-cap.k1 { animation-delay: 2s; } .ov304-cap.k2 { animation-delay: 4s; }
.ov304-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov304-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov304-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov304 .hl, .ov304 .mv, .ov304-cap { animation: none; }
  .ov304 .hl, .ov304 .mv { opacity: 1; }
  .ov304-caps { display: flex; flex-direction: column; }
  .ov304-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => <rect key={r + "-" + c} className={"bx" + (r >= 1 && r <= 2 && c >= 1 && c <= 2 ? " hl k2" : "")} x={30 + c * 36} y={12 + r * 36} width="32" height="32" rx="4" />))}
        <rect className="hl k0" x="30" y="12" width="108" height="36" rx="4" />
        <rect className="hl k1" x="30" y="48" width="36" height="72" rx="4" />
        <text className="dm" x="250" y="40">big block (0,0) to (2,2)</text>
        <text className="dm" x="250" y="60">minus top strip, minus left strip</text>
        <text className="dm" x="250" y="80">plus the shared corner (0,0)</text>
      </svg>
      <div className="ov304-caps">
        <span className="ov304-cap">Sum of the big block from the top-left corner to the bottom-right cell</span>
        <span className="ov304-cap k1">Subtract the strip above the rectangle, then the strip to its left</span>
        <span className="ov304-cap k2">The corner cell was removed twice, so add it back: rectangle sum in O(1)</span>
      </div>
      <div className="ov304-goal">Goal: any sub-rectangle sum after one O(mn) prefix-sum build</div>
    </div>
  );
}
