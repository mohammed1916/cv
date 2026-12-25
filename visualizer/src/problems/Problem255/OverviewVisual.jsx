export default function OverviewVisual() {
  const seq = [5, 2, 1, 3, 6];
  return (
    <div className="ov255" role="img" aria-label="Read the preorder values in order; a stack holds the path, and every value must stay above the lower bound set by the last node we turned away from">
      <style>{`
.ov255 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov255 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov255 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov255 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov255 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov255 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov255 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov255-hl 6s infinite; }
.ov255 .k0 { animation-delay: 0s; } .ov255 .k1 { animation-delay: 2s; } .ov255 .k2 { animation-delay: 4s; }
.ov255 .mv { fill: var(--primary); animation: ov255-hl 6s infinite; opacity: 0.35; }
.ov255-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov255-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov255-cap 6s infinite; }
.ov255-cap.k1 { animation-delay: 2s; } .ov255-cap.k2 { animation-delay: 4s; }
.ov255-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov255-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov255-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov255 .hl, .ov255 .mv, .ov255-cap { animation: none; }
  .ov255 .hl, .ov255 .mv { opacity: 1; }
  .ov255-caps { display: flex; flex-direction: column; }
  .ov255-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {seq.map((v, i) => <g key={i}><rect className="bx" x={10 + i * 70} y="14" width="54" height="34" rx="6" /><text className="tx" x={37 + i * 70} y="37">{v}</text></g>)}
        <rect className="hl k0" x="10" y="8" width="54" height="46" rx="8" />
        <rect className="hl k1" x="150" y="8" width="124" height="46" rx="8" />
        <rect className="hl k2" x="290" y="8" width="54" height="46" rx="8" />
        <text className="dm" x="190" y="92">3 must sit between the bound 2 and the root 5</text>
        <text className="dm" x="190" y="112">a value below the bound (say 1 after 2 went left) makes it invalid</text>
      </svg>
      <div className="ov255-caps">
        <span className="ov255-cap">5 is the root; the next values 2 and 1 go left, so the stack holds them</span>
        <span className="ov255-cap k1">3 is inside (2, 5): it is a right child of 2, the bound rises to 2 for the rest</span>
        <span className="ov255-cap k2">6 is greater than the root 5 and the bound, so this preorder is valid</span>
      </div>
      <div className="ov255-goal">Goal: check a preorder sequence is a BST walk in O(n) with a stack and a lower bound</div>
    </div>
  );
}
