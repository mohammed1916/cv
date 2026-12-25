export default function OverviewVisual() {
  const before = [1, 2, 3, 4];
  const after = [1, 4, 2, 3];
  return (
    <div className="ov384" role="img" aria-label="Fisher-Yates walks from the last index down; each step swaps the current slot with a random slot at or before it, so every order is equally likely">
      <style>{`
.ov384 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov384 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov384 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov384 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov384 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov384 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov384 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov384-hl 6s infinite; }
.ov384 .k0 { animation-delay: 0s; } .ov384 .k1 { animation-delay: 2s; } .ov384 .k2 { animation-delay: 4s; }
.ov384 .mv { fill: var(--primary); animation: ov384-hl 6s infinite; opacity: 0.35; }
.ov384-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov384-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov384-cap 6s infinite; }
.ov384-cap.k1 { animation-delay: 2s; } .ov384-cap.k2 { animation-delay: 4s; }
.ov384-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov384-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov384-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov384 .hl, .ov384 .mv, .ov384-cap { animation: none; }
  .ov384 .hl, .ov384 .mv { opacity: 1; }
  .ov384-caps { display: flex; flex-direction: column; }
  .ov384-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {before.map((v, i) => <g key={"b" + i}><rect className={"bx" + (i === 3 || i === 1 ? " hl k0" : "")} x={10 + i * 70} y="14" width="54" height="34" rx="6" /><text className="tx" x={37 + i * 70} y="37">{v}</text></g>)}
        {after.map((v, i) => <g key={"a" + i}><rect className="bx hl k2" x={10 + i * 70} y="96" width="54" height="34" rx="6" /><text className="tx" x={37 + i * 70} y="119">{v}</text></g>)}
        <text className="dm" x="190" y="72">i = 3: swap with random j ≤ 3, here j = 1, swap 2 and 4</text>
      </svg>
      <div className="ov384-caps">
        <span className="ov384-cap">Start at the last index i = 3 and pick a random j from 0 to 3</span>
        <span className="ov384-cap k1">Swap the values at i and j, then move i down one place</span>
        <span className="ov384-cap k2">Repeat until i = 1; the result is a uniform random permutation</span>
      </div>
      <div className="ov384-goal">Goal: shuffle an array so every ordering is equally likely</div>
    </div>
  );
}
