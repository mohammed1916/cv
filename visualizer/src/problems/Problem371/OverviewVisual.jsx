export default function OverviewVisual() {
  const rows = [["a = 010 (2)", "b = 011 (3)"], ["XOR 001, carry 100", "sum 101"], ["XOR 101, carry 000", "result 5"]];
  return (
    <div className="ov371" role="img" aria-label="XOR adds bits without carrying; AND finds the bits that carry, and shifting them left gives the next carry; repeat until no carry is left">
      <style>{`
.ov371 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov371 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov371 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov371 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov371 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov371 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov371 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov371-hl 6s infinite; }
.ov371 .k0 { animation-delay: 0s; } .ov371 .k1 { animation-delay: 2s; } .ov371 .k2 { animation-delay: 4s; }
.ov371 .mv { fill: var(--primary); animation: ov371-hl 6s infinite; opacity: 0.35; }
.ov371-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov371-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov371-cap 6s infinite; }
.ov371-cap.k1 { animation-delay: 2s; } .ov371-cap.k2 { animation-delay: 4s; }
.ov371-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov371-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov371-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov371 .hl, .ov371 .mv, .ov371-cap { animation: none; }
  .ov371 .hl, .ov371 .mv { opacity: 1; }
  .ov371-caps { display: flex; flex-direction: column; }
  .ov371-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {rows.map((r, i) => <g key={i}><rect className={"bx hl k" + i} x="20" y={14 + i * 42} width="340" height="34" rx="8" /><text className="tx" x="110" y={36 + i * 42}>{r[0]}</text><text className="dm" x="270" y={36 + i * 42}>{r[1]}</text></g>)}
        <text className="dm" x="190" y="142">2 + 3 = 5 with no + operator</text>
      </svg>
      <div className="ov371-caps">
        <span className="ov371-cap">2 XOR 3 = 1 (the bits without carry), and 2 AND 3 shifted left gives carry 4</span>
        <span className="ov371-cap k1">Add 1 and 4 the same way: XOR 5, carry 0</span>
        <span className="ov371-cap k2">No carry is left, so the result is 5</span>
      </div>
      <div className="ov371-goal">Goal: add two integers using only bit operations</div>
    </div>
  );
}
