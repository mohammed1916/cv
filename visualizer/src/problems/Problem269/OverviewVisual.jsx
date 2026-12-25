export default function OverviewVisual() {
  const letters = ["a", "b", "c"];
  const edges = [[0, 1], [1, 2]];
  return (
    <div className="ov269" role="img" aria-label="Each pair of neighbours gives an ordering edge between their first differing letters; a topological sort of those edges is the alphabet">
      <style>{`
.ov269 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov269 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov269 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov269 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov269 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov269 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov269 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov269-hl 6s infinite; }
.ov269 .k0 { animation-delay: 0s; } .ov269 .k1 { animation-delay: 2s; } .ov269 .k2 { animation-delay: 4s; }
.ov269 .mv { fill: var(--primary); animation: ov269-hl 6s infinite; opacity: 0.35; }
.ov269-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov269-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov269-cap 6s infinite; }
.ov269-cap.k1 { animation-delay: 2s; } .ov269-cap.k2 { animation-delay: 4s; }
.ov269-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov269-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov269-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov269 .hl, .ov269 .mv, .ov269-cap { animation: none; }
  .ov269 .hl, .ov269 .mv { opacity: 1; }
  .ov269-caps { display: flex; flex-direction: column; }
  .ov269-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {letters.map((l, i) => <g key={i}><circle className={"bx hl k" + i} cx={60 + i * 130} cy="70" r="22" /><text className="tx" x={60 + i * 130} y="75">{l}</text></g>)}
        {edges.map(([a], i) => <line key={i} className="ln" x1={82 + a * 130} y1="70" x2={138 + a * 130} y2="70" />)}
        <text className="dm" x="190" y="128">"ab" then "ac" gives a before b; "ac" then "bc" gives a before b and b before c</text>
        <text className="dm" x="190" y="146">no edge back, so the order is a, b, c</text>
      </svg>
      <div className="ov269-caps">
        <span className="ov269-cap">From "ab" and "ac": the first differing letters b and c are not both known yet, so read "bc" next</span>
        <span className="ov269-cap k1">Each neighbouring pair gives one edge: a then b, and b then c</span>
        <span className="ov269-cap k2">Topological order a, b, c; a leftover cycle would mean no valid order</span>
      </div>
      <div className="ov269-goal">Goal: one valid alphabet order consistent with the sorted words</div>
    </div>
  );
}
