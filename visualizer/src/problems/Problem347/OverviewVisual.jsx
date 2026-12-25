export default function OverviewVisual() {
  const buckets = [[], [3], [2], [1]];
  return (
    <div className="ov347" role="img" aria-label="Count each value, drop each value into the bucket whose index is its count, then read buckets from the highest count down until k values are collected">
      <style>{`
.ov347 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov347 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov347 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov347 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov347 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov347 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov347 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov347-hl 6s infinite; }
.ov347 .k0 { animation-delay: 0s; } .ov347 .k1 { animation-delay: 2s; } .ov347 .k2 { animation-delay: 4s; }
.ov347 .mv { fill: var(--primary); animation: ov347-hl 6s infinite; opacity: 0.35; }
.ov347-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov347-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov347-cap 6s infinite; }
.ov347-cap.k1 { animation-delay: 2s; } .ov347-cap.k2 { animation-delay: 4s; }
.ov347-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov347-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov347-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov347 .hl, .ov347 .mv, .ov347-cap { animation: none; }
  .ov347 .hl, .ov347 .mv { opacity: 1; }
  .ov347-caps { display: flex; flex-direction: column; }
  .ov347-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {buckets.map((b, i) => <g key={i}><text className="dm" x="20" y={30 + i * 30}>{"count " + i}</text>{b.map((v, j) => <rect key={j} className="bx" x={110 + j * 40} y={14 + i * 30} width="32" height="24" rx="5" />)}{b.map((v, j) => <text key={"t" + j} className="tx" x={126 + j * 40} y={31 + i * 30}>{v}</text>)}</g>)}
        <rect className="hl k0" x="108" y="90" width="150" height="26" rx="8" />
        <text className="tx" x="190" y="130">top 2: value 1 (count 3), value 2 (count 2)</text>
      </svg>
      <div className="ov347-caps">
        <span className="ov347-cap">Count: 1 appears 3 times, 2 twice, 3 once</span>
        <span className="ov347-cap k1">Buckets indexed by count: bucket 3 holds 1, bucket 2 holds 2, bucket 1 holds 3</span>
        <span className="ov347-cap k2">Read from the highest bucket down: 1 and 2 fill k = 2</span>
      </div>
      <div className="ov347-goal">Goal: top k frequent values in O(n) with bucket sort</div>
    </div>
  );
}
