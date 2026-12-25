export default function OverviewVisual() {
  const odd = [1, 3, 5];
  const even = [2, 4];
  return (
    <div className="ov328" role="img" aria-label="Walk odd and even positions together, linking alternate nodes into two chains, then attach the even chain after the odd chain">
      <style>{`
.ov328 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov328 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov328 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov328 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov328 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov328 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov328 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov328-hl 6s infinite; }
.ov328 .k0 { animation-delay: 0s; } .ov328 .k1 { animation-delay: 2s; } .ov328 .k2 { animation-delay: 4s; }
.ov328 .mv { fill: var(--primary); animation: ov328-hl 6s infinite; opacity: 0.35; }
.ov328-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov328-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov328-cap 6s infinite; }
.ov328-cap.k1 { animation-delay: 2s; } .ov328-cap.k2 { animation-delay: 4s; }
.ov328-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov328-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov328-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov328 .hl, .ov328 .mv, .ov328-cap { animation: none; }
  .ov328 .hl, .ov328 .mv { opacity: 1; }
  .ov328-caps { display: flex; flex-direction: column; }
  .ov328-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {odd.map((v, i) => <g key={"o" + i}><circle className="bx hl k0" cx={40 + i * 90} cy="40" r="16" /><text className="tx" x={40 + i * 90} y="45">{v}</text></g>)}
        {even.map((v, i) => <g key={"e" + i}><circle className="bx hl k1" cx={85 + i * 90} cy="100" r="16" /><text className="tx" x={85 + i * 90} y="105">{v}</text></g>)}
        <text className="dm" x="190" y="142">odd chain 1, 3, 5 then even chain 2, 4</text>
      </svg>
      <div className="ov328-caps">
        <span className="ov328-cap">Odd nodes 1, 3, 5 are linked to each other</span>
        <span className="ov328-cap k1">Even nodes 2, 4 are linked to each other</span>
        <span className="ov328-cap k2">Attach the even chain after the last odd node: 1, 3, 5, 2, 4</span>
      </div>
      <div className="ov328-goal">Goal: group nodes by position parity in one pass and O(1) extra space</div>
    </div>
  );
}
