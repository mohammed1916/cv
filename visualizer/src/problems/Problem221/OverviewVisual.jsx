export default function OverviewVisual() {
  const grid = [[1, 1, 0], [1, 1, 1], [1, 1, 1]];
  const dp = [[1, 1, 0], [1, 2, 1], [1, 2, 2]];
  return (
    <div className="ov221" role="img" aria-label="Grid of ones and zeros; each 1 takes the smallest of its top, left and diagonal squares plus one">
      <style>{`
.ov221 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov221 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov221 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov221 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov221 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov221 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov221 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov221-hl 6s infinite; }
.ov221 .k0 { animation-delay: 0s; } .ov221 .k1 { animation-delay: 2s; } .ov221 .k2 { animation-delay: 4s; }
.ov221 .mv { fill: var(--primary); animation: ov221-hl 6s infinite; opacity: 0.35; }
.ov221-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov221-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov221-cap 6s infinite; }
.ov221-cap.k1 { animation-delay: 2s; } .ov221-cap.k2 { animation-delay: 4s; }
.ov221-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov221-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov221-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov221 .hl, .ov221 .mv, .ov221-cap { animation: none; }
  .ov221 .hl, .ov221 .mv { opacity: 1; }
  .ov221-caps { display: flex; flex-direction: column; }
  .ov221-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 200">
        {grid.map((row, r) => row.map((v, c) => (
          <g key={r + "-" + c}>
            <rect className={"bx" + (r === 1 && c === 1 ? " " : "")} x={40 + c * 60} y={10 + r * 50} width="54" height="44" rx="6" />
            <text className="tx" x={67 + c * 60} y={38 + r * 50}>{dp[r][c]}</text>
          </g>
        )))}
        <rect className="hl k0" x="100" y="60" width="54" height="44" rx="6" />
        <rect className="hl k1" x="160" y="110" width="54" height="44" rx="6" />
        <rect className="hl k2" x="40" y="10" width="174" height="144" rx="8" />
        <text className="dm" x="340" y="60">dp = size of the</text>
        <text className="dm" x="340" y="74">largest square ending here</text>
      </svg>
      <div className="ov221-caps">
        <span className="ov221-cap">Cell (1,1): min(1, 1, 1) + 1 = 2 square grows</span>
        <span className="ov221-cap k1">Cell (2,2): min(top 1, left 2, diagonal 2) + 1 = 2</span>
        <span className="ov221-cap k2">Largest dp value is 2, so the answer is 2 x 2 = 4 area</span>
      </div>
      <div className="ov221-goal">Goal: the largest all-ones square, reported as its area</div>
    </div>
  );
}
