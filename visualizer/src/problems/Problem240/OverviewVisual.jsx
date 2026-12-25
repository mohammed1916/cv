export default function OverviewVisual() {
  const m = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]];
  const path = [[0, 3], [0, 2], [0, 1], [1, 1]];
  return (
    <div className="ov240" role="img" aria-label="Start at the top-right corner: a value that is too big moves left, one that is too small moves down, until the target is found">
      <style>{`
.ov240 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov240 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov240 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov240 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov240 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov240 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov240 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov240-hl 6s infinite; }
.ov240 .k0 { animation-delay: 0s; } .ov240 .k1 { animation-delay: 2s; } .ov240 .k2 { animation-delay: 4s; }
.ov240 .mv { fill: var(--primary); animation: ov240-hl 6s infinite; opacity: 0.35; }
.ov240-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov240-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov240-cap 6s infinite; }
.ov240-cap.k1 { animation-delay: 2s; } .ov240-cap.k2 { animation-delay: 4s; }
.ov240-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov240-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov240-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov240 .hl, .ov240 .mv, .ov240-cap { animation: none; }
  .ov240 .hl, .ov240 .mv { opacity: 1; }
  .ov240-caps { display: flex; flex-direction: column; }
  .ov240-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 200">
        {m.map((row, r) => row.map((v, c) => <g key={r + "-" + c}><rect className="bx" x={30 + c * 62} y={10 + r * 52} width="54" height="42" rx="6" /><text className="tx" x={57 + c * 62} y={36 + r * 52}>{v}</text></g>))}
        {path.map(([r, c], i) => <rect key={"p" + i} className={"hl k" + Math.min(2, i)} x={30 + c * 62} y={10 + r * 52} width="54" height="42" rx="6" />)}
        <text className="dm" x="190" y="186">target 5: 11 too big, 7 too big, 4 too small, then 5 found</text>
      </svg>
      <div className="ov240-caps">
        <span className="ov240-cap">Start at 11 (top-right): 11 is bigger than 5, so move left</span>
        <span className="ov240-cap k1">7 is still bigger, move left to 4; 4 is smaller, so move down</span>
        <span className="ov240-cap k2">Down to 5 at row 2 column 2: target found</span>
      </div>
      <div className="ov240-goal">Goal: search a row- and column-sorted matrix in O(m + n) steps</div>
    </div>
  );
}
