export default function OverviewVisual() {
  const tokens = ["1", "2", "#", "#", "3", "4", "#", "#", "5", "#", "#"];
  return (
    <div className="ov297" role="img" aria-label="Write each node in preorder and mark missing children with #; reading the tokens back in the same order rebuilds the same shape">
      <style>{`
.ov297 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov297 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov297 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov297 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov297 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov297 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov297 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov297-hl 6s infinite; }
.ov297 .k0 { animation-delay: 0s; } .ov297 .k1 { animation-delay: 2s; } .ov297 .k2 { animation-delay: 4s; }
.ov297 .mv { fill: var(--primary); animation: ov297-hl 6s infinite; opacity: 0.35; }
.ov297-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov297-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov297-cap 6s infinite; }
.ov297-cap.k1 { animation-delay: 2s; } .ov297-cap.k2 { animation-delay: 4s; }
.ov297-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov297-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov297-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov297 .hl, .ov297 .mv, .ov297-cap { animation: none; }
  .ov297 .hl, .ov297 .mv { opacity: 1; }
  .ov297-caps { display: flex; flex-direction: column; }
  .ov297-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {tokens.map((t, i) => <g key={i}><rect className={"bx" + (t === "#" ? "" : " hl k" + Math.min(2, Math.floor(i / 4)))} x={6 + i * 33} y="24" width="28" height="30" rx="5" /><text className="dm" x={20 + i * 33} y="20" style={{ fontSize: 10 }}>{i}</text><text className="tx" x={20 + i * 33} y="44" style={{ fontSize: 11 }}>{t}</text></g>)}
        <text className="dm" x="190" y="92">1,2,#,#,3,4,#,#,5,#,#</text>
        <text className="dm" x="190" y="112">read the list left to right to rebuild the tree</text>
      </svg>
      <div className="ov297-caps">
        <span className="ov297-cap">Write the root 1, then its left subtree 2 with two missing children</span>
        <span className="ov297-cap k1">Then the right subtree 3, with children 4 and 5</span>
        <span className="ov297-cap k2">Reading in the same order rebuilds the identical tree</span>
      </div>
      <div className="ov297-goal">Goal: convert a tree to a string and back without losing its shape</div>
    </div>
  );
}
