export default function OverviewVisual() {
  const nodes = [1, 2, 3];
  return (
    <div className="ov382" role="img" aria-label="Reservoir sampling: at the i-th node, keep it with probability 1 over i, so every node ends up chosen with equal chance without knowing the length">
      <style>{`
.ov382 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov382 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov382 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov382 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov382 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov382 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov382 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov382-hl 6s infinite; }
.ov382 .k0 { animation-delay: 0s; } .ov382 .k1 { animation-delay: 2s; } .ov382 .k2 { animation-delay: 4s; }
.ov382 .mv { fill: var(--primary); animation: ov382-hl 6s infinite; opacity: 0.35; }
.ov382-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov382-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov382-cap 6s infinite; }
.ov382-cap.k1 { animation-delay: 2s; } .ov382-cap.k2 { animation-delay: 4s; }
.ov382-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov382-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov382-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov382 .hl, .ov382 .mv, .ov382-cap { animation: none; }
  .ov382 .hl, .ov382 .mv { opacity: 1; }
  .ov382-caps { display: flex; flex-direction: column; }
  .ov382-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {nodes.map((v, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 90} y="20" width="60" height="36" rx="6" /><text className="tx" x={50 + i * 90} y="44">{v}</text><text className="dm" x={50 + i * 90} y="72">{"1/" + (i + 1)}</text></g>)}
        <text className="dm" x="190" y="112">node 1 is kept; node 2 replaces it with 1/2; node 3 with 1/3</text>
      </svg>
      <div className="ov382-caps">
        <span className="ov382-cap">Node 1 is the first candidate: kept with probability 1</span>
        <span className="ov382-cap k1">Node 2 replaces the kept value with probability 1/2</span>
        <span className="ov382-cap k2">Node 3 replaces it with probability 1/3; each node ends up chosen with probability 1/3</span>
      </div>
      <div className="ov382-goal">Goal: uniform random node from a singly linked list in one pass</div>
    </div>
  );
}
