export default function OverviewVisual() {
  const a = [1, 7, 11];
  const b = [2, 4, 6];
  return (
    <div className="ov373" role="img" aria-label="Each row of the first list contributes its next candidate in the second list; a min-heap pops the smallest sum, then advances only that row">
      <style>{`
.ov373 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov373 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov373 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov373 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov373 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov373 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov373 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov373-hl 6s infinite; }
.ov373 .k0 { animation-delay: 0s; } .ov373 .k1 { animation-delay: 2s; } .ov373 .k2 { animation-delay: 4s; }
.ov373 .mv { fill: var(--primary); animation: ov373-hl 6s infinite; opacity: 0.35; }
.ov373-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov373-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov373-cap 6s infinite; }
.ov373-cap.k1 { animation-delay: 2s; } .ov373-cap.k2 { animation-delay: 4s; }
.ov373-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov373-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov373-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov373 .hl, .ov373 .mv, .ov373-cap { animation: none; }
  .ov373 .hl, .ov373 .mv { opacity: 1; }
  .ov373-caps { display: flex; flex-direction: column; }
  .ov373-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {a.map((v, i) => <g key={i}><rect className="bx" x={10 + i * 56} y="8" width="46" height="30" rx="6" /><text className="tx" x={33 + i * 56} y="28">{v}</text></g>)}
        {b.map((v, i) => <g key={"b" + i}><rect className="bx" x={10 + i * 56} y="54" width="46" height="30" rx="6" /><text className="tx" x={33 + i * 56} y="74">{v}</text></g>)}
        <rect className="hl k0" x="66" y="6" width="46" height="34" rx="6" />
        <rect className="hl k1" x="10" y="52" width="46" height="34" rx="6" />
        <rect className="hl k2" x="10" y="100" width="210" height="34" rx="8" />
        <text className="tx" x="115" y="122">pairs: [1,2] [1,4] [1,6]</text>
      </svg>
      <div className="ov373-caps">
        <span className="ov373-cap">Heap starts with the first pair [1, 2], the smallest sum 3</span>
        <span className="ov373-cap k1">Pop [1, 2] and push the next candidate from the same row: [1, 4] (sum 5)</span>
        <span className="ov373-cap k2">Keep popping: the three smallest pairs are [1, 2], [1, 4], [1, 6]</span>
      </div>
      <div className="ov373-goal">Goal: k pairs with smallest sums without generating all pairs</div>
    </div>
  );
}
