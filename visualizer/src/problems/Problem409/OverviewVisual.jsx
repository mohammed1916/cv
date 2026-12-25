export default function OverviewVisual() {
  const counts = [["a", 1], ["b", 2], ["c", 4], ["d", 1]];
  return (
    <div className="ov409" role="img" aria-label="Each letter with count c gives floor(c / 2) mirrored pairs; add two per pair, then one extra for a centre if any count was odd">
      <style>{`
.ov409 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov409 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov409 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov409 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov409 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov409 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov409 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov409-hl 6s infinite; }
.ov409 .k0 { animation-delay: 0s; } .ov409 .k1 { animation-delay: 2s; } .ov409 .k2 { animation-delay: 4s; }
.ov409 .mv { fill: var(--primary); animation: ov409-hl 6s infinite; opacity: 0.35; }
.ov409-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov409-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov409-cap 6s infinite; }
.ov409-cap.k1 { animation-delay: 2s; } .ov409-cap.k2 { animation-delay: 4s; }
.ov409-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov409-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov409-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov409 .hl, .ov409 .mv, .ov409-cap { animation: none; }
  .ov409 .hl, .ov409 .mv { opacity: 1; }
  .ov409-caps { display: flex; flex-direction: column; }
  .ov409-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {counts.map((c, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={10 + i * 88} y="16" width="78" height="46" rx="8" /><text className="tx" x={49 + i * 88} y="36">{c[0] + " ×" + c[1]}</text><text className="dm" x={49 + i * 88} y="54">{"pairs " + Math.floor(c[1] / 2)}</text></g>)}
        <text className="dm" x="190" y="110">pairs total 1 + 2 = 3 → 6 letters, plus centre c → 7</text>
      </svg>
      <div className="ov409-caps">
        <span className="ov409-cap">c with count 4 gives 2 pairs, b with count 2 gives 1 pair</span>
        <span className="ov409-cap k1">a and d have count 1: no pairs, but odd counts allow one letter in the centre</span>
        <span className="ov409-cap k2">Total 6 letters from pairs, plus the centre letter: 7</span>
      </div>
      <div className="ov409-goal">Goal: longest palindrome that can be built from the letters</div>
    </div>
  );
}
