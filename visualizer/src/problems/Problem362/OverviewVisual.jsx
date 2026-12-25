export default function OverviewVisual() {
  const hits = [1, 2, 300];
  return (
    <div className="ov362" role="img" aria-label="Hits arrive in time order; a query first drops hits older than the window from the front of the queue, then counts what is left">
      <style>{`
.ov362 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov362 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov362 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov362 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov362 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov362 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov362 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov362-hl 6s infinite; }
.ov362 .k0 { animation-delay: 0s; } .ov362 .k1 { animation-delay: 2s; } .ov362 .k2 { animation-delay: 4s; }
.ov362 .mv { fill: var(--primary); animation: ov362-hl 6s infinite; opacity: 0.35; }
.ov362-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov362-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov362-cap 6s infinite; }
.ov362-cap.k1 { animation-delay: 2s; } .ov362-cap.k2 { animation-delay: 4s; }
.ov362-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov362-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov362-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov362 .hl, .ov362 .mv, .ov362-cap { animation: none; }
  .ov362 .hl, .ov362 .mv { opacity: 1; }
  .ov362-caps { display: flex; flex-direction: column; }
  .ov362-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        <line className="ln" x1="20" y1="60" x2="360" y2="60" />
        {hits.map((t, i) => <g key={i}><circle className={"bx hl k" + Math.min(2, i)} cx={30 + (t / 300) * 320} cy="60" r="8" /><text className="dm" x={30 + (t / 300) * 320} y="44">{"t=" + t}</text></g>)}
        <text className="dm" x="190" y="104">query at t = 300, window 300: all 3 hits are inside (0, 300]</text>
      </svg>
      <div className="ov362-caps">
        <span className="ov362-cap">Hits at t = 1 and t = 2 sit at the front of the queue</span>
        <span className="ov362-cap k1">Query at t = 300: the window (0, 300] keeps all three, so the count is 3</span>
        <span className="ov362-cap k2">Expired hits would be popped from the front first, so the queue stays short</span>
      </div>
      <div className="ov362-goal">Goal: hits in the last 5 minutes, with the queue as a sliding time window</div>
    </div>
  );
}
