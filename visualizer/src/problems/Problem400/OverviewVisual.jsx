export default function OverviewVisual() {
  const blocks = [["1-digit", "9 numbers × 1 = 9"], ["2-digit", "90 numbers × 2 = 180"]];
  return (
    <div className="ov400" role="img" aria-label="Skip whole blocks of numbers by digit count: 9 one-digit numbers, then 90 two-digit numbers, until the position falls inside one number">
      <style>{`
.ov400 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov400 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov400 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov400 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov400 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov400 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov400 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov400-hl 6s infinite; }
.ov400 .k0 { animation-delay: 0s; } .ov400 .k1 { animation-delay: 2s; } .ov400 .k2 { animation-delay: 4s; }
.ov400 .mv { fill: var(--primary); animation: ov400-hl 6s infinite; opacity: 0.35; }
.ov400-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov400-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov400-cap 6s infinite; }
.ov400-cap.k1 { animation-delay: 2s; } .ov400-cap.k2 { animation-delay: 4s; }
.ov400-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov400-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov400-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov400 .hl, .ov400 .mv, .ov400-cap { animation: none; }
  .ov400 .hl, .ov400 .mv { opacity: 1; }
  .ov400-caps { display: flex; flex-direction: column; }
  .ov400-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {blocks.map((b, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 180} y="20" width="160" height="60" rx="10" /><text className="tx" x={100 + i * 180} y="46">{b[0]}</text><text className="dm" x={100 + i * 180} y="64">{b[1]}</text></g>)}
        <text className="dm" x="190" y="112">n = 11: 9 digits used by 1-digit numbers, position 11 is in 10</text>
        <text className="dm" x="190" y="132">the 2nd digit of 10 is 0</text>
      </svg>
      <div className="ov400-caps">
        <span className="ov400-cap">One-digit numbers use 9 positions; position 11 is past them</span>
        <span className="ov400-cap k1">Skip into two-digit numbers: position 2 inside the block, which starts at 10</span>
        <span className="ov400-cap k2">The digit at that position of 10 is 0: the answer is 0</span>
      </div>
      <div className="ov400-goal">Goal: digit at position n in the sequence 1 2 3 ... without building the string</div>
    </div>
  );
}
