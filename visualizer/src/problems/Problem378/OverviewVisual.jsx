export default function OverviewVisual() {
  const m = [[1, 3], [2, 4]];
  return (
    <div className="ov378" role="img" aria-label="Each row is sorted, so a min-heap holds the smallest unseen cell of each row; popping k times yields the k-th smallest value">
      <style>{`
.ov378 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov378 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov378 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov378 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov378 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov378 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov378 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov378-hl 6s infinite; }
.ov378 .k0 { animation-delay: 0s; } .ov378 .k1 { animation-delay: 2s; } .ov378 .k2 { animation-delay: 4s; }
.ov378 .mv { fill: var(--primary); animation: ov378-hl 6s infinite; opacity: 0.35; }
.ov378-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov378-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov378-cap 6s infinite; }
.ov378-cap.k1 { animation-delay: 2s; } .ov378-cap.k2 { animation-delay: 4s; }
.ov378-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov378-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov378-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov378 .hl, .ov378 .mv, .ov378-cap { animation: none; }
  .ov378 .hl, .ov378 .mv { opacity: 1; }
  .ov378-caps { display: flex; flex-direction: column; }
  .ov378-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {m.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className={"bx" + (r === 0 && c === 0 ? " hl k0" : r === 1 && c === 0 ? " hl k1" : "")} x={40 + c * 60} y={14 + r * 44} width="50" height="36" rx="6" /><text className="tx" x={65 + c * 60} y={38 + r * 44}>{v}</text></g>))}
        <text className="dm" x="250" y="40">heap pops: 1, then 2</text>
        <text className="dm" x="250" y="60">then 3 is the 3rd smallest</text>
        <rect className="hl k2" x="230" y="90" width="120" height="30" rx="8" />
        <text className="tx" x="290" y="110">answer 3</text>
      </svg>
      <div className="ov378-caps">
        <span className="ov378-cap">Heap starts with the first cell of each row: 1 and 2</span>
        <span className="ov378-cap k1">Pop 1 (1st smallest), push its right neighbour 3; pop 2 (2nd smallest)</span>
        <span className="ov378-cap k2">Pop 3 as the 3rd smallest: the answer for k = 3 is 3</span>
      </div>
      <div className="ov378-goal">Goal: k-th smallest in a row- and column-sorted matrix with a frontier heap</div>
    </div>
  );
}
