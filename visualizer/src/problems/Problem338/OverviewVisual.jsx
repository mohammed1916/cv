export default function OverviewVisual() {
  const bits = [0, 1, 1, 2, 1, 2];
  return (
    <div className="ov338" role="img" aria-label="Each count is the count for half the number plus the last bit; reuse earlier answers so every value is computed in one step">
      <style>{`
.ov338 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov338 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov338 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov338 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov338 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov338 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov338 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov338-hl 6s infinite; }
.ov338 .k0 { animation-delay: 0s; } .ov338 .k1 { animation-delay: 2s; } .ov338 .k2 { animation-delay: 4s; }
.ov338 .mv { fill: var(--primary); animation: ov338-hl 6s infinite; opacity: 0.35; }
.ov338-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov338-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov338-cap 6s infinite; }
.ov338-cap.k1 { animation-delay: 2s; } .ov338-cap.k2 { animation-delay: 4s; }
.ov338-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov338-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov338-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov338 .hl, .ov338 .mv, .ov338-cap { animation: none; }
  .ov338 .hl, .ov338 .mv { opacity: 1; }
  .ov338-caps { display: flex; flex-direction: column; }
  .ov338-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {bits.map((b, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i % 3)} x={8 + i * 60} y="20" width="50" height="40" rx="6" /><text className="dm" x={33 + i * 60} y="14">{i}</text><text className="tx" x={33 + i * 60} y="45">{b}</text></g>)}
        <text className="dm" x="190" y="92">bits(5) = bits(2) + 1 = 1 + 1 = 2</text>
      </svg>
      <div className="ov338-caps">
        <span className="ov338-cap">Count for 0 is 0; for 1 is 1 (one set bit)</span>
        <span className="ov338-cap k1">Count for 3 is bits(1) + 1 = 2: the last bit adds one more</span>
        <span className="ov338-cap k2">Count for 5 is bits(2) + 1 = 2: all counts reuse smaller results</span>
      </div>
      <div className="ov338-goal">Goal: number of set bits for every value from 0 to n in O(n)</div>
    </div>
  );
}
