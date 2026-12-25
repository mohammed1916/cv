export default function OverviewVisual() {
  const order = [1, 10, 11, 12, 13, 2];
  return (
    <div className="ov386" role="img" aria-label="Depth-first order of the number tree: visit a number, then its children num × 10 + 0 up to num × 10 + 9 while they stay at most n">
      <style>{`
.ov386 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov386 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov386 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov386 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov386 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov386 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov386 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov386-hl 6s infinite; }
.ov386 .k0 { animation-delay: 0s; } .ov386 .k1 { animation-delay: 2s; } .ov386 .k2 { animation-delay: 4s; }
.ov386 .mv { fill: var(--primary); animation: ov386-hl 6s infinite; opacity: 0.35; }
.ov386-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov386-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov386-cap 6s infinite; }
.ov386-cap.k1 { animation-delay: 2s; } .ov386-cap.k2 { animation-delay: 4s; }
.ov386-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov386-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov386-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov386 .hl, .ov386 .mv, .ov386-cap { animation: none; }
  .ov386 .hl, .ov386 .mv { opacity: 1; }
  .ov386-caps { display: flex; flex-direction: column; }
  .ov386-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {order.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, Math.floor(i / 2))} x={10 + i * 60} y="22" width="50" height="34" rx="6" /><text className="tx" x={35 + i * 60} y="45">{v}</text></g>)}
        <text className="dm" x="190" y="92">n = 13: 1, then 10 to 13, then the next root 2</text>
        <text className="dm" x="190" y="112">children of 1 are 10 to 19; only 10 to 13 are at most n</text>
      </svg>
      <div className="ov386-caps">
        <span className="ov386-cap">Start at root 1; its first child 10 is still at most 13</span>
        <span className="ov386-cap k1">Visit 10, 11, 12 and 13 as children of 1 in order</span>
        <span className="ov386-cap k2">Then the next root 2 begins: the order is lexicographic</span>
      </div>
      <div className="ov386-goal">Goal: numbers 1 to n in lexicographic order in O(n) time with no sort</div>
    </div>
  );
}
