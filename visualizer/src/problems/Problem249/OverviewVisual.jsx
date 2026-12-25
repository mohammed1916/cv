export default function OverviewVisual() {
  const groups = [["abc → 11", ["abc", "bcd", "xyz"]], ["acef → 221", ["acef"]]];
  return (
    <div className="ov249" role="img" aria-label="Two words are shifts of each other when their letter gaps (mod 26) match, so the gap pattern is the group key">
      <style>{`
.ov249 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov249 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov249 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov249 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov249 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov249 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov249 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov249-hl 6s infinite; }
.ov249 .k0 { animation-delay: 0s; } .ov249 .k1 { animation-delay: 2s; } .ov249 .k2 { animation-delay: 4s; }
.ov249 .mv { fill: var(--primary); animation: ov249-hl 6s infinite; opacity: 0.35; }
.ov249-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov249-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov249-cap 6s infinite; }
.ov249-cap.k1 { animation-delay: 2s; } .ov249-cap.k2 { animation-delay: 4s; }
.ov249-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov249-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov249-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov249 .hl, .ov249 .mv, .ov249-cap { animation: none; }
  .ov249 .hl, .ov249 .mv { opacity: 1; }
  .ov249-caps { display: flex; flex-direction: column; }
  .ov249-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {groups.map((g, gi) => <g key={gi}><rect className={"hl k" + gi} x="10" y={12 + gi * 80} width="150" height="34" rx="8" /><text className="tx" x="85" y={34 + gi * 80}>{g[0]}</text>{g[1].map((w, wi) => <g key={wi}><rect className="bx" x={180 + wi * 62} y={12 + gi * 80} width="54" height="34" rx="6" /><text className="tx" x={207 + wi * 62} y={34 + gi * 80}>{w}</text></g>)}</g>)}
        <text className="dm" x="190" y="148">abc, bcd, xyz all have gaps 1,1 (mod 26)</text>
      </svg>
      <div className="ov249-caps">
        <span className="ov249-cap">abc has gaps 1 and 1; that pattern is its key</span>
        <span className="ov249-cap k1">bcd also has gaps 1 and 1, so it joins the same bucket; xyz wraps the same way</span>
        <span className="ov249-cap k2">acef has gaps 2, 2, 1: a new key with its own bucket</span>
      </div>
      <div className="ov249-goal">Goal: group words that are shifts of each other by hashing their gap pattern</div>
    </div>
  );
}
