export default function OverviewVisual() {
  const digits = ["9", "1", "6"];
  return (
    <div className="ov246" role="img" aria-label="Check digits from both ends: each outer pair must be a valid mirror pair, moving inward until the pointers cross">
      <style>{`
.ov246 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov246 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov246 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov246 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov246 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov246 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov246 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov246-hl 6s infinite; }
.ov246 .k0 { animation-delay: 0s; } .ov246 .k1 { animation-delay: 2s; } .ov246 .k2 { animation-delay: 4s; }
.ov246 .mv { fill: var(--primary); animation: ov246-hl 6s infinite; opacity: 0.35; }
.ov246-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov246-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov246-cap 6s infinite; }
.ov246-cap.k1 { animation-delay: 2s; } .ov246-cap.k2 { animation-delay: 4s; }
.ov246-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov246-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov246-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov246 .hl, .ov246 .mv, .ov246-cap { animation: none; }
  .ov246 .hl, .ov246 .mv { opacity: 1; }
  .ov246-caps { display: flex; flex-direction: column; }
  .ov246-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {digits.map((d, i) => <g key={i}><rect className="bx" x={60 + i * 80} y="20" width="54" height="40" rx="6" /><text className="tx" x={87 + i * 80} y="46">{d}</text></g>)}
        <rect className="hl k0" x="54" y="14" width="68" height="52" rx="8" />
        <rect className="hl k1" x="214" y="14" width="68" height="52" rx="8" />
        <text className="dm" x="190" y="100">pairs (9,6) and (1,1)</text>
        <text className="tx" x="190" y="122">strobogrammatic</text>
      </svg>
      <div className="ov246-caps">
        <span className="ov246-cap">Outer pair 9 and 6: 9 mirrors to 6, so the pair is valid</span>
        <span className="ov246-cap k1">Next pair 1 and 1: 1 mirrors to itself, valid</span>
        <span className="ov246-cap k2">Pointers cross with no failed pair, so the number is strobogrammatic</span>
      </div>
      <div className="ov246-goal">Goal: decide whether a number reads the same when rotated by 180 degrees</div>
    </div>
  );
}
