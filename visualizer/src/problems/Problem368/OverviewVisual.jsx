export default function OverviewVisual() {
  const nums = [1, 2, 3];
  return (
    <div className="ov368" role="img" aria-label="Sort the numbers; a divisible chain is increasing, so extend the best chain ending at any earlier divisor and keep a parent link to rebuild it">
      <style>{`
.ov368 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov368 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov368 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov368 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov368 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov368 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov368 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov368-hl 6s infinite; }
.ov368 .k0 { animation-delay: 0s; } .ov368 .k1 { animation-delay: 2s; } .ov368 .k2 { animation-delay: 4s; }
.ov368 .mv { fill: var(--primary); animation: ov368-hl 6s infinite; opacity: 0.35; }
.ov368-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov368-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov368-cap 6s infinite; }
.ov368-cap.k1 { animation-delay: 2s; } .ov368-cap.k2 { animation-delay: 4s; }
.ov368-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov368-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov368-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov368 .hl, .ov368 .mv, .ov368-cap { animation: none; }
  .ov368 .hl, .ov368 .mv { opacity: 1; }
  .ov368-caps { display: flex; flex-direction: column; }
  .ov368-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {nums.map((v, i) => <g key={i}><circle className={"bx hl k" + i} cx={60 + i * 120} cy="50" r="22" /><text className="tx" x={60 + i * 120} y="55">{v}</text></g>)}
        <line className="ln" x1="82" y1="50" x2="98" y2="50" />
        <line className="ln" x1="202" y1="50" x2="218" y2="50" />
        <text className="dm" x="190" y="110">chains: [1, 2] and [1, 3], both length 2</text>
      </svg>
      <div className="ov368-caps">
        <span className="ov368-cap">Sorted: 1, 2, 3; 2 is divisible by 1, so the chain [1, 2] has length 2</span>
        <span className="ov368-cap k1">3 is divisible by 1 too, giving the chain [1, 3] of the same length</span>
        <span className="ov368-cap k2">Keep one best chain: the answer is [1, 2] (any longest chain is accepted)</span>
      </div>
      <div className="ov368-goal">Goal: largest subset where every pair is divisible, via sorting and DP</div>
    </div>
  );
}
