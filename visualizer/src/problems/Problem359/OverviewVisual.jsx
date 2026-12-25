export default function OverviewVisual() {
  const reqs = [[1, "foo", true], [2, "foo", false], [11, "foo", true], [5, "bar", true]];
  return (
    <div className="ov359" role="img" aria-label="Store the last accepted time for each message; a new request is accepted only when its time is at least 10 seconds after that">
      <style>{`
.ov359 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov359 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov359 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov359 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov359 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov359 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov359 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov359-hl 6s infinite; }
.ov359 .k0 { animation-delay: 0s; } .ov359 .k1 { animation-delay: 2s; } .ov359 .k2 { animation-delay: 4s; }
.ov359 .mv { fill: var(--primary); animation: ov359-hl 6s infinite; opacity: 0.35; }
.ov359-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov359-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov359-cap 6s infinite; }
.ov359-cap.k1 { animation-delay: 2s; } .ov359-cap.k2 { animation-delay: 4s; }
.ov359-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov359-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov359-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov359 .hl, .ov359 .mv, .ov359-cap { animation: none; }
  .ov359 .hl, .ov359 .mv { opacity: 1; }
  .ov359-caps { display: flex; flex-direction: column; }
  .ov359-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        <line className="ln" x1="20" y1="70" x2="360" y2="70" />
        {reqs.map(([t, m, ok], i) => <g key={i}><circle className={"bx hl k" + Math.min(2, i)} cx={30 + t * 28} cy="70" r="8" /><text className="dm" x={30 + t * 28} y="94">{t + " " + m}</text><text className="tx" x={30 + t * 28} y="50">{ok ? "✓" : "✗"}</text></g>)}
      </svg>
      <div className="ov359-caps">
        <span className="ov359-cap">foo at t=1 is accepted; last time for foo is now 1</span>
        <span className="ov359-cap k1">foo at t=2 is only 1 second later: rejected</span>
        <span className="ov359-cap k2">foo at t=11 is 10 seconds after 1: accepted; bar is tracked separately</span>
      </div>
      <div className="ov359-goal">Goal: rate-limit each message to one print per 10 seconds</div>
    </div>
  );
}
