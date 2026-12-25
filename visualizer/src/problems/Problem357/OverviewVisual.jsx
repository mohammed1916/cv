export default function OverviewVisual() {
  const places = [["1-digit", "10"], ["2-digit", "9 × 9 = 81"]];
  return (
    <div className="ov357" role="img" aria-label="Count numbers with unique digits by place: the first digit has 9 choices, then each later place loses one more digit from the pool">
      <style>{`
.ov357 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov357 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov357 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov357 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov357 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov357 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov357 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov357-hl 6s infinite; }
.ov357 .k0 { animation-delay: 0s; } .ov357 .k1 { animation-delay: 2s; } .ov357 .k2 { animation-delay: 4s; }
.ov357 .mv { fill: var(--primary); animation: ov357-hl 6s infinite; opacity: 0.35; }
.ov357-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov357-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov357-cap 6s infinite; }
.ov357-cap.k1 { animation-delay: 2s; } .ov357-cap.k2 { animation-delay: 4s; }
.ov357-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov357-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov357-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov357 .hl, .ov357 .mv, .ov357-cap { animation: none; }
  .ov357 .hl, .ov357 .mv { opacity: 1; }
  .ov357-caps { display: flex; flex-direction: column; }
  .ov357-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {places.map((p, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 180} y="20" width="160" height="50" rx="10" /><text className="tx" x={100 + i * 180} y="46">{p[0]}</text><text className="dm" x={100 + i * 180} y="62">{p[1]}</text></g>)}
        <text className="dm" x="190" y="110">total for n = 2: 10 + 81 = 91</text>
      </svg>
      <div className="ov357-caps">
        <span className="ov357-cap">One-digit numbers 0 to 9 all have unique digits: 10 values</span>
        <span className="ov357-cap k1">Two digits: first digit 1-9 (9 choices), second from the remaining 9 digits, giving 81</span>
        <span className="ov357-cap k2">Add them: 10 + 81 = 91 numbers with unique digits</span>
      </div>
      <div className="ov357-goal">Goal: count integers below 10^n whose digits are all different</div>
    </div>
  );
}
