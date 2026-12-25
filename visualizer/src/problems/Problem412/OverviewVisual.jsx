export default function OverviewVisual() {
  const rows = [["3", "Fizz"], ["5", "Buzz"], ["15", "FizzBuzz"], ["7", "7"]];
  return (
    <div className="ov412" role="img" aria-label="Test divisibility by 15 first, then 3 and 5 separately; otherwise write the number itself">
      <style>{`
.ov412 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov412 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov412 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov412 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov412 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov412 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov412 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov412-hl 6s infinite; }
.ov412 .k0 { animation-delay: 0s; } .ov412 .k1 { animation-delay: 2s; } .ov412 .k2 { animation-delay: 4s; }
.ov412 .mv { fill: var(--primary); animation: ov412-hl 6s infinite; opacity: 0.35; }
.ov412-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov412-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov412-cap 6s infinite; }
.ov412-cap.k1 { animation-delay: 2s; } .ov412-cap.k2 { animation-delay: 4s; }
.ov412-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov412-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov412-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov412 .hl, .ov412 .mv, .ov412-cap { animation: none; }
  .ov412 .hl, .ov412 .mv { opacity: 1; }
  .ov412-caps { display: flex; flex-direction: column; }
  .ov412-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {rows.map((r, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={10 + i * 92} y="24" width="82" height="48" rx="8" /><text className="dm" x={51 + i * 92} y="42">{r[0]}</text><text className="tx" x={51 + i * 92} y="60">{r[1]}</text></g>)}
        <text className="dm" x="190" y="108">the order of checks matters: 15 is tested before 3 and 5</text>
      </svg>
      <div className="ov412-caps">
        <span className="ov412-cap">3 is divisible by 3 only: Fizz</span>
        <span className="ov412-cap k1">5 is divisible by 5 only: Buzz</span>
        <span className="ov412-cap k2">15 is divisible by both: FizzBuzz; 7 has neither, so it stays 7</span>
      </div>
      <div className="ov412-goal">Goal: fizz buzz output for 1 to n</div>
    </div>
  );
}
