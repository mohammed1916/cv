export default function OverviewVisual() {
  const tweets = [["A", "t5"], ["B", "t4"], ["A", "t2"], ["C", "t1"]];
  return (
    <div className="ov355" role="img" aria-label="Each user keeps a time-ordered list of tweets; the feed merges the user's and followees' newest tweets and keeps the newest ten">
      <style>{`
.ov355 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov355 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov355 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov355 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov355 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov355 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov355 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov355-hl 6s infinite; }
.ov355 .k0 { animation-delay: 0s; } .ov355 .k1 { animation-delay: 2s; } .ov355 .k2 { animation-delay: 4s; }
.ov355 .mv { fill: var(--primary); animation: ov355-hl 6s infinite; opacity: 0.35; }
.ov355-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov355-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov355-cap 6s infinite; }
.ov355-cap.k1 { animation-delay: 2s; } .ov355-cap.k2 { animation-delay: 4s; }
.ov355-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov355-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov355-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov355 .hl, .ov355 .mv, .ov355-cap { animation: none; }
  .ov355 .hl, .ov355 .mv { opacity: 1; }
  .ov355-caps { display: flex; flex-direction: column; }
  .ov355-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {tweets.map((t, i) => <g key={i}><rect className={"bx" + (i < 3 ? " hl k" + Math.min(2, i) : "")} x={10 + i * 88} y="20" width="80" height="40" rx="8" /><text className="tx" x={50 + i * 88} y="40">{t[0]}</text><text className="dm" x={50 + i * 88} y="54">{t[1]}</text></g>)}
        <text className="dm" x="190" y="100">feed = newest tweets from user and followees, merged by time</text>
        <text className="dm" x="190" y="120">only the newest ten are shown</text>
      </svg>
      <div className="ov355-caps">
        <span className="ov355-cap">Merge the newest tweet of each followed author by time</span>
        <span className="ov355-cap k1">Newest first: t5 (A), t4 (B), then t2 (A) from the next list</span>
        <span className="ov355-cap k2">Keep at most ten; here all four fit, newest first</span>
      </div>
      <div className="ov355-goal">Goal: news feed from a merged, time-ordered set of tweets</div>
    </div>
  );
}
