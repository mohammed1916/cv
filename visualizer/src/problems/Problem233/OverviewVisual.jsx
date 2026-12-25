export default function OverviewVisual() {
  const rows = [["ones", "1, 11", "2"], ["tens", "10, 11, 12, 13", "4"]];
  return (
    <div className="ov233" role="img" aria-label="Count digit ones place by place: at each place value, decide how many numbers up to n have a 1 there">
      <style>{`
.ov233 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov233 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov233 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov233 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov233 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov233 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov233 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov233-hl 6s infinite; }
.ov233 .k0 { animation-delay: 0s; } .ov233 .k1 { animation-delay: 2s; } .ov233 .k2 { animation-delay: 4s; }
.ov233 .mv { fill: var(--primary); animation: ov233-hl 6s infinite; opacity: 0.35; }
.ov233-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov233-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov233-cap 6s infinite; }
.ov233-cap.k1 { animation-delay: 2s; } .ov233-cap.k2 { animation-delay: 4s; }
.ov233-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov233-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov233-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov233 .hl, .ov233 .mv, .ov233-cap { animation: none; }
  .ov233 .hl, .ov233 .mv { opacity: 1; }
  .ov233-caps { display: flex; flex-direction: column; }
  .ov233-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {rows.map((r, i) => <g key={i}><rect className={"bx hl k" + i} x="30" y={20 + i * 56} width="330" height="44" rx="8" /><text className="tx" x="60" y={48 + i * 56}>{r[0]}</text><text className="dm" x="200" y={48 + i * 56}>{r[1]}</text><text className="tx" x="330" y={48 + i * 56}>{r[2]}</text></g>)}
        <text className="dm" x="190" y="146">n = 13: total ones = 2 + 4 = 6</text>
      </svg>
      <div className="ov233-caps">
        <span className="ov233-cap">Ones place: 1 and 11 end in digit 1, so 2 ones</span>
        <span className="ov233-cap k1">Tens place: 10 to 13 have a 1 in the tens, so 4 ones</span>
        <span className="ov233-cap k2">Add the places: 2 + 4 = 6 ones in total</span>
      </div>
      <div className="ov233-goal">Goal: count the digit 1 in every number from 0 to n by place value</div>
    </div>
  );
}
