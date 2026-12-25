export default function OverviewVisual() {
  const rows = [["post 1", "same 0", "diff 2", "total 2"], ["post 2", "same 2", "diff 2", "total 4"], ["post 3", "same 2", "diff 4", "total 6"]];
  return (
    <div className="ov276" role="img" aria-label="Track two totals: posts that match the previous colour and posts that differ; each new post updates both from the old totals">
      <style>{`
.ov276 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov276 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov276 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov276 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov276 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov276 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov276 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov276-hl 6s infinite; }
.ov276 .k0 { animation-delay: 0s; } .ov276 .k1 { animation-delay: 2s; } .ov276 .k2 { animation-delay: 4s; }
.ov276 .mv { fill: var(--primary); animation: ov276-hl 6s infinite; opacity: 0.35; }
.ov276-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov276-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov276-cap 6s infinite; }
.ov276-cap.k1 { animation-delay: 2s; } .ov276-cap.k2 { animation-delay: 4s; }
.ov276-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov276-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov276-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov276 .hl, .ov276 .mv, .ov276-cap { animation: none; }
  .ov276 .hl, .ov276 .mv { opacity: 1; }
  .ov276-caps { display: flex; flex-direction: column; }
  .ov276-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {rows.map((r, i) => <g key={i}><rect className={"bx hl k" + i} x="20" y={12 + i * 40} width="340" height="32" rx="8" /><text className="tx" x="60" y={34 + i * 40}>{r[0]}</text><text className="dm" x="180" y={34 + i * 40}>{r[1] + "  " + r[2]}</text><text className="tx" x="320" y={34 + i * 40}>{r[3]}</text></g>)}
        <text className="dm" x="190" y="142">k = 2 colours, n = 3 posts: 6 ways</text>
      </svg>
      <div className="ov276-caps">
        <span className="ov276-cap">Post 1: 2 ways in total, both colours free, none yet matching</span>
        <span className="ov276-cap k1">Post 2: same colour needs the last two to differ (2 ways) and different colour gives 2 more</span>
        <span className="ov276-cap k2">Post 3 totals 6: the last row is the answer</span>
      </div>
      <div className="ov276-goal">Goal: count colourings of a fence with no three consecutive posts in one colour</div>
    </div>
  );
}
