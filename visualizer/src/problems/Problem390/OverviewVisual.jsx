export default function OverviewVisual() {
  const rounds = [[1, 3, 5, 7, 9], [2, 4, 6, 8], [2, 6], [6]];
  return (
    <div className="ov390" role="img" aria-label="Each round removes every other number, alternating the side it starts from; the head and the step are tracked, not the whole row">
      <style>{`
.ov390 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov390 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov390 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov390 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov390 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov390 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov390 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov390-hl 6s infinite; }
.ov390 .k0 { animation-delay: 0s; } .ov390 .k1 { animation-delay: 2s; } .ov390 .k2 { animation-delay: 4s; }
.ov390 .mv { fill: var(--primary); animation: ov390-hl 6s infinite; opacity: 0.35; }
.ov390-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov390-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov390-cap 6s infinite; }
.ov390-cap.k1 { animation-delay: 2s; } .ov390-cap.k2 { animation-delay: 4s; }
.ov390-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov390-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov390-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov390 .hl, .ov390 .mv, .ov390-cap { animation: none; }
  .ov390 .hl, .ov390 .mv { opacity: 1; }
  .ov390-caps { display: flex; flex-direction: column; }
  .ov390-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {rounds.map((r, ri) => <g key={ri}>{r.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, ri)} x={10 + i * 40} y={14 + ri * 38} width="34" height="28" rx="6" /><text className="tx" x={27 + i * 40} y={33 + ri * 38}>{v}</text></g>)}</g>)}
        <text className="dm" x="190" y="164">n = 9: last number left is 6</text>
      </svg>
      <div className="ov390-caps">
        <span className="ov390-cap">Round 1 from the left removes 1, 3, 5, 7, 9: left with 2, 4, 6, 8</span>
        <span className="ov390-cap k1">Round 2 from the right removes 8 and 4: left with 2 and 6</span>
        <span className="ov390-cap k2">Round 3 from the left removes 2: 6 remains, the answer</span>
      </div>
      <div className="ov390-goal">Goal: last remaining number in O(log n) by tracking the head and the step</div>
    </div>
  );
}
