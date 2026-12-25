export default function OverviewVisual() {
  const u = 30;
  return (
    <div className="ov223" role="img" aria-label="Two overlapping rectangles; add both areas then subtract the shared overlap once">
      <style>{`
.ov223 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov223 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov223 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov223 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov223 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov223 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov223 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov223-hl 6s infinite; }
.ov223 .k0 { animation-delay: 0s; } .ov223 .k1 { animation-delay: 2s; } .ov223 .k2 { animation-delay: 4s; }
.ov223 .mv { fill: var(--primary); animation: ov223-hl 6s infinite; opacity: 0.35; }
.ov223-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov223-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov223-cap 6s infinite; }
.ov223-cap.k1 { animation-delay: 2s; } .ov223-cap.k2 { animation-delay: 4s; }
.ov223-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov223-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov223-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov223 .hl, .ov223 .mv, .ov223-cap { animation: none; }
  .ov223 .hl, .ov223 .mv { opacity: 1; }
  .ov223-caps { display: flex; flex-direction: column; }
  .ov223-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 200">
        <rect className="bx" x={60} y={150 - 3 * u} width={3 * u} height={3 * u} />
        <rect className="bx" x={60 + 2 * u} y={150 - 4 * u} width={3 * u} height={3 * u} />
        <rect className="hl k2" x={60 + 2 * u} y={150 - 3 * u} width={u} height={2 * u} />
        <text className="tx" x={60 + 1.5 * u} y={150 - 1.5 * u}>A = 9</text>
        <text className="tx" x={60 + 3.5 * u} y={150 - 2.5 * u}>B = 9</text>
        <text className="tx" x={60 + 2.5 * u} y={150 - 1.2 * u}>overlap = 2</text>
        <text className="dm" x="190" y="180">A = 3 x 3, B = 3 x 3, overlap = 1 x 2</text>
      </svg>
      <div className="ov223-caps">
        <span className="ov223-cap">Area of A: 3 x 3 = 9</span>
        <span className="ov223-cap k1">Area of B: 3 x 3 = 9</span>
        <span className="ov223-cap k2">Overlap is 1 x 2 = 2; subtract it once: 9 + 9 - 2 = 16</span>
      </div>
      <div className="ov223-goal">Goal: total covered area, with the shared part counted once</div>
    </div>
  );
}
