export default function OverviewVisual() {
  const nums = [7, 2, 9, 4, 8, 1];
  return (
    <div className="ov215" role="img" aria-label="Scan seven numbers while keeping a min-heap of the three largest; the root is the third largest">
      <style>{`
.ov215 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov215 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov215 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov215 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov215 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov215 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov215 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov215-hl 6s infinite; }
.ov215 .k0 { animation-delay: 0s; } .ov215 .k1 { animation-delay: 2s; } .ov215 .k2 { animation-delay: 4s; }
.ov215 .mv { fill: var(--primary); animation: ov215-hl 6s infinite; opacity: 0.35; }
.ov215-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov215-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov215-cap 6s infinite; }
.ov215-cap.k1 { animation-delay: 2s; } .ov215-cap.k2 { animation-delay: 4s; }
.ov215-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov215-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov215-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov215 .hl, .ov215 .mv, .ov215-cap { animation: none; }
  .ov215 .hl, .ov215 .mv { opacity: 1; }
  .ov215-caps { display: flex; flex-direction: column; }
  .ov215-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 200">
        {nums.map((v, i) => (
          <g key={i}>
            <rect className="bx" x={10 + i * 60} y="6" width="48" height="34" rx="6" />
            <text className="tx" x={34 + i * 60} y="29">{v}</text>
          </g>
        ))}
        <rect className="hl k0" x="10" y="0" width="170" height="44" rx="8" />
        <rect className="hl k1" x="190" y="0" width="58" height="44" rx="8" />
        <line className="ln" x1="190" y1="110" x2="110" y2="160" />
        <line className="ln" x1="190" y1="110" x2="270" y2="160" />
        <circle className="hl k2" cx="190" cy="110" r="22" />
        <circle className="bx" cx="190" cy="110" r="22" />
        <text className="tx" x="190" y="115">7</text>
        <circle className="bx" cx="110" cy="172" r="18" />
        <text className="tx" x="110" y="177">8</text>
        <circle className="bx" cx="270" cy="172" r="18" />
        <text className="tx" x="270" y="177">9</text>
        <text className="dm" x="190" y="72">heap of the three largest, smallest at the root</text>
      </svg>
      <div className="ov215-caps">
        <span className="ov215-cap">Heap starts with 7, 2, 9; the root 2 is the smallest kept</span>
        <span className="ov215-cap k1">4 beats the root 2, so pop 2 and push 4; 8 does the same to 4</span>
        <span className="ov215-cap k2">Root 7 is the third largest value of the whole list</span>
      </div>
      <div className="ov215-goal">Goal: the heap root is the k-th largest without sorting everything</div>
    </div>
  );
}
