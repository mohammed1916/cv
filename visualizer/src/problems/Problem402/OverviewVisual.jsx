export default function OverviewVisual() {
  const digits = ["1", "4", "3", "2", "2", "1", "9"];
  return (
    <div className="ov402" role="img" aria-label="Keep a stack of digits; while the top is larger than the next digit and removals remain, pop it, so smaller digits settle to the front">
      <style>{`
.ov402 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov402 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov402 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov402 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov402 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov402 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov402 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov402-hl 6s infinite; }
.ov402 .k0 { animation-delay: 0s; } .ov402 .k1 { animation-delay: 2s; } .ov402 .k2 { animation-delay: 4s; }
.ov402 .mv { fill: var(--primary); animation: ov402-hl 6s infinite; opacity: 0.35; }
.ov402-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov402-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov402-cap 6s infinite; }
.ov402-cap.k1 { animation-delay: 2s; } .ov402-cap.k2 { animation-delay: 4s; }
.ov402-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov402-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov402-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov402 .hl, .ov402 .mv, .ov402-cap { animation: none; }
  .ov402 .hl, .ov402 .mv { opacity: 1; }
  .ov402-caps { display: flex; flex-direction: column; }
  .ov402-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {digits.map((d, i) => <g key={i}><rect className={"bx" + (i === 1 || i === 2 ? " hl k0" : "")} x={8 + i * 52} y="14" width="44" height="34" rx="6" /><text className="tx" x={30 + i * 52} y="37">{d}</text></g>)}
        <rect className="hl k1" x="8" y="62" width="200" height="30" rx="8" />
        <text className="tx" x="108" y="82">stack after pops: 1 2 2 1 9</text>
        <rect className="hl k2" x="8" y="104" width="160" height="28" rx="8" />
        <text className="tx" x="88" y="123">result 1219</text>
      </svg>
      <div className="ov402-caps">
        <span className="ov402-cap">4 then 3: 4 is larger than 3, so pop the 4 (1 removal used)</span>
        <span className="ov402-cap k1">Digits 3 and 2 each pop a larger top; three removals spent in total</span>
        <span className="ov402-cap k2">Remaining stack 1, 2, 2, 1, 9 without leading zeros gives 1219</span>
      </div>
      <div className="ov402-goal">Goal: smallest number after removing k digits, with a monotonic stack</div>
    </div>
  );
}
