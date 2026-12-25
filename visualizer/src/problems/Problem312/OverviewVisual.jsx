export default function OverviewVisual() {
  const v = [3, 1, 5, 8];
  return (
    <div className="ov312" role="img" aria-label="Think of the balloon that bursts last inside an interval; its neighbours outside stay, so the left and right sides become separate smaller problems">
      <style>{`
.ov312 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov312 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov312 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov312 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov312 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov312 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov312 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov312-hl 6s infinite; }
.ov312 .k0 { animation-delay: 0s; } .ov312 .k1 { animation-delay: 2s; } .ov312 .k2 { animation-delay: 4s; }
.ov312 .mv { fill: var(--primary); animation: ov312-hl 6s infinite; opacity: 0.35; }
.ov312-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov312-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov312-cap 6s infinite; }
.ov312-cap.k1 { animation-delay: 2s; } .ov312-cap.k2 { animation-delay: 4s; }
.ov312-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov312-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov312-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov312 .hl, .ov312 .mv, .ov312-cap { animation: none; }
  .ov312 .hl, .ov312 .mv { opacity: 1; }
  .ov312-caps { display: flex; flex-direction: column; }
  .ov312-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {v.map((x, i) => <g key={i}><rect className={"bx" + (i === 2 ? " hl k2" : "")} x={20 + i * 80} y="20" width="60" height="40" rx="8" /><text className="tx" x={50 + i * 80} y="45">{x}</text></g>)}
        <rect className="hl k0" x="20" y="14" width="140" height="52" rx="10" />
        <rect className="hl k1" x="180" y="14" width="140" height="52" rx="10" />
        <text className="dm" x="190" y="100">last burst inside [3..8]: coins 3·5·8 = 120</text>
        <text className="dm" x="190" y="122">left side [3,1] and right side [8] solved first</text>
      </svg>
      <div className="ov312-caps">
        <span className="ov312-cap">Pick 5 as the last balloon to burst: its neighbours are 1 and 8 at that moment</span>
        <span className="ov312-cap k1">Left and right parts become independent subproblems around it</span>
        <span className="ov312-cap k2">The answer comes from the best choice of last balloon in each interval</span>
      </div>
      <div className="ov312-goal">Goal: maximum coins from bursting every balloon, by interval dynamic programming</div>
    </div>
  );
}
