export default function OverviewVisual() {
  const groups = [[[0, 1, 2], "component 1"], [[3, 4], "component 2"]];
  return (
    <div className="ov323" role="img" aria-label="Start a search from each unvisited node; each search marks a whole component, so the number of searches is the number of components">
      <style>{`
.ov323 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov323 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov323 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov323 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov323 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov323 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov323 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov323-hl 6s infinite; }
.ov323 .k0 { animation-delay: 0s; } .ov323 .k1 { animation-delay: 2s; } .ov323 .k2 { animation-delay: 4s; }
.ov323 .mv { fill: var(--primary); animation: ov323-hl 6s infinite; opacity: 0.35; }
.ov323-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov323-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov323-cap 6s infinite; }
.ov323-cap.k1 { animation-delay: 2s; } .ov323-cap.k2 { animation-delay: 4s; }
.ov323-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov323-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov323-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov323 .hl, .ov323 .mv, .ov323-cap { animation: none; }
  .ov323 .hl, .ov323 .mv { opacity: 1; }
  .ov323-caps { display: flex; flex-direction: column; }
  .ov323-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {groups.map((g, gi) => <g key={gi}><rect className={"hl k" + gi} x={20 + gi * 180} y="20" width="150" height="80" rx="12" />{g[0].map((n, j) => <g key={j}><circle className="bx" cx={50 + gi * 180 + j * 46} cy="60" r="14" /><text className="tx" x={50 + gi * 180 + j * 46} y="65">{n}</text></g>)}<text className="dm" x={95 + gi * 180} y="90">{g[1]}</text></g>)}
        <text className="dm" x="190" y="130">edges: 0-1, 1-2, 3-4; 2 components</text>
      </svg>
      <div className="ov323-caps">
        <span className="ov323-cap">Search from node 0: it reaches 1 and 2 and marks component 1</span>
        <span className="ov323-cap k1">Node 3 is still unvisited: start a new search, which marks 3 and 4</span>
        <span className="ov323-cap k2">No unvisited node remains: the number of searches, 2, is the answer</span>
      </div>
      <div className="ov323-goal">Goal: count connected components of an undirected graph</div>
    </div>
  );
}
