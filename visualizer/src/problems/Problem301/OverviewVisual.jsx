export default function OverviewVisual() {
  const chars = ["(", ")", "(", ")", ")", "(", ")"];
  return (
    <div className="ov301" role="img" aria-label="Count the brackets that cannot match, then try deleting that many; keep only deletions that leave a balanced string">
      <style>{`
.ov301 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov301 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov301 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov301 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov301 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov301 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov301 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov301-hl 6s infinite; }
.ov301 .k0 { animation-delay: 0s; } .ov301 .k1 { animation-delay: 2s; } .ov301 .k2 { animation-delay: 4s; }
.ov301 .mv { fill: var(--primary); animation: ov301-hl 6s infinite; opacity: 0.35; }
.ov301-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov301-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov301-cap 6s infinite; }
.ov301-cap.k1 { animation-delay: 2s; } .ov301-cap.k2 { animation-delay: 4s; }
.ov301-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov301-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov301-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov301 .hl, .ov301 .mv, .ov301-cap { animation: none; }
  .ov301 .hl, .ov301 .mv { opacity: 1; }
  .ov301-caps { display: flex; flex-direction: column; }
  .ov301-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {chars.map((c, i) => <g key={i}><rect className={"bx" + (i === 4 ? " hl k0" : "")} x={8 + i * 50} y="16" width="40" height="36" rx="6" /><text className="tx" x={28 + i * 50} y="40">{c}</text></g>)}
        <text className="dm" x="190" y="78">the ")" at index 4 has no open bracket before it: delete one</text>
        <rect className="hl k1" x="8" y="92" width="170" height="28" rx="8" />
        <text className="tx" x="93" y="111">()()()</text>
        <rect className="hl k2" x="190" y="92" width="170" height="28" rx="8" />
        <text className="tx" x="275" y="111">(())()</text>
      </svg>
      <div className="ov301-caps">
        <span className="ov301-cap">Scan left to right: one ")" has nothing to close, so one deletion is needed</span>
        <span className="ov301-cap k1">Deleting the unmatched ")" gives one valid answer, "()()()"</span>
        <span className="ov301-cap k2">Other deletions also work; every distinct balanced result is kept</span>
      </div>
      <div className="ov301-goal">Goal: all distinct valid strings from the fewest removals</div>
    </div>
  );
}
