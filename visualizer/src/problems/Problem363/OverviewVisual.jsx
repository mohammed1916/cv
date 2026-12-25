export default function OverviewVisual() {
  const m = [[1, 0, 1], [0, -2, 3]];
  return (
    <div className="ov363" role="img" aria-label="Fix two columns, collapse the rows between them into sums, then look for the best prefix sum that keeps the rectangle within k">
      <style>{`
.ov363 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov363 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov363 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov363 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov363 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov363 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov363 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov363-hl 6s infinite; }
.ov363 .k0 { animation-delay: 0s; } .ov363 .k1 { animation-delay: 2s; } .ov363 .k2 { animation-delay: 4s; }
.ov363 .mv { fill: var(--primary); animation: ov363-hl 6s infinite; opacity: 0.35; }
.ov363-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov363-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov363-cap 6s infinite; }
.ov363-cap.k1 { animation-delay: 2s; } .ov363-cap.k2 { animation-delay: 4s; }
.ov363-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov363-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov363-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov363 .hl, .ov363 .mv, .ov363-cap { animation: none; }
  .ov363 .hl, .ov363 .mv { opacity: 1; }
  .ov363-caps { display: flex; flex-direction: column; }
  .ov363-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {m.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className={"bx" + (c < 2 && r === 0 ? " hl k0" : "")} x={40 + c * 60} y={20 + r * 46} width="50" height="38" rx="6" /><text className="tx" x={65 + c * 60} y={44 + r * 46}>{v}</text></g>))}
        <rect className="hl k1" x="40" y="20" width="110" height="84" rx="8" />
        <text className="dm" x="250" y="50">columns 0 to 1: sums 1, -2</text>
        <text className="dm" x="250" y="70">prefix pick under k = 2: sum 1</text>
        <rect className="hl k2" x="230" y="94" width="120" height="28" rx="8" />
      </svg>
      <div className="ov363-caps">
        <span className="ov363-cap">Columns 0 and 1 are fixed; each row adds into one running sum per row</span>
        <span className="ov363-cap k1">The best sub-range of those row sums that stays at most 2 is 1 (or 2 with a second pick)</span>
        <span className="ov363-cap k2">Maximum rectangle sum no larger than k is 2</span>
      </div>
      <div className="ov363-goal">Goal: largest sub-rectangle sum that does not exceed k, in O(n² m log m)</div>
    </div>
  );
}
