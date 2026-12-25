export default function OverviewVisual() {
  const vals = [4, 5, 1, 9];
  return (
    <div className="ov237" role="img" aria-label="The node to delete is copied from its successor and the successor is unlinked, so no pointer to the previous node is needed">
      <style>{`
.ov237 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov237 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov237 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov237 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov237 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov237 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov237 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov237-hl 6s infinite; }
.ov237 .k0 { animation-delay: 0s; } .ov237 .k1 { animation-delay: 2s; } .ov237 .k2 { animation-delay: 4s; }
.ov237 .mv { fill: var(--primary); animation: ov237-hl 6s infinite; opacity: 0.35; }
.ov237-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov237-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov237-cap 6s infinite; }
.ov237-cap.k1 { animation-delay: 2s; } .ov237-cap.k2 { animation-delay: 4s; }
.ov237-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov237-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov237-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov237 .hl, .ov237 .mv, .ov237-cap { animation: none; }
  .ov237 .hl, .ov237 .mv { opacity: 1; }
  .ov237-caps { display: flex; flex-direction: column; }
  .ov237-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {vals.map((v, i) => <g key={i}><rect className={"bx" + (i === 1 ? " hl k0" : i === 2 ? " hl k1" : "")} x={10 + i * 88} y="30" width="46" height="36" rx="6" /><text className="tx" x={33 + i * 88} y="54">{v}</text>{i < 3 ? <line className="ln" x1={56 + i * 88} y1="48" x2={98 + i * 88} y2="48" /> : null}</g>)}
        <text className="dm" x="190" y="100">delete node 5: copy 1 into it, then skip the old 1</text>
        <rect className="hl k2" x="10" y="20" width="200" height="56" rx="10" />
      </svg>
      <div className="ov237-caps">
        <span className="ov237-cap">Node to delete is 5; its next node holds 1</span>
        <span className="ov237-cap k1">Copy 1 into the node that holds 5, so it now reads 1</span>
        <span className="ov237-cap k2">Skip the old 1 by linking to 9: list becomes 4 → 1 → 9</span>
      </div>
      <div className="ov237-goal">Goal: delete a node without access to the node before it</div>
    </div>
  );
}
