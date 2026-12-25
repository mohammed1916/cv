export default function OverviewVisual() {
  const groups = [["1", "One Thousand"], ["205", "Two Hundred Five"]];
  return (
    <div className="ov273" role="img" aria-label="Split the number into groups of three digits; each group is read as hundreds, tens and ones, then the group name is added">
      <style>{`
.ov273 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov273 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov273 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov273 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov273 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov273 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov273 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov273-hl 6s infinite; }
.ov273 .k0 { animation-delay: 0s; } .ov273 .k1 { animation-delay: 2s; } .ov273 .k2 { animation-delay: 4s; }
.ov273 .mv { fill: var(--primary); animation: ov273-hl 6s infinite; opacity: 0.35; }
.ov273-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov273-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov273-cap 6s infinite; }
.ov273-cap.k1 { animation-delay: 2s; } .ov273-cap.k2 { animation-delay: 4s; }
.ov273-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov273-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov273-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov273 .hl, .ov273 .mv, .ov273-cap { animation: none; }
  .ov273 .hl, .ov273 .mv { opacity: 1; }
  .ov273-caps { display: flex; flex-direction: column; }
  .ov273-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {groups.map((g, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 180} y="20" width="164" height="60" rx="10" /><text className="tx" x={102 + i * 180} y="46">{g[0]}</text><text className="dm" x={102 + i * 180} y="66">{g[1]}</text></g>)}
        <text className="dm" x="190" y="112">1205 → groups 1 and 205</text>
        <text className="dm" x="190" y="132">each group read as hundreds, tens and ones</text>
      </svg>
      <div className="ov273-caps">
        <span className="ov273-cap">Group 1 is read first and gets the name Thousand: One Thousand</span>
        <span className="ov273-cap k1">Group 205 is read as Two Hundred Five</span>
        <span className="ov273-cap k2">Join the parts: One Thousand Two Hundred Five</span>
      </div>
      <div className="ov273-goal">Goal: spell any non-negative integer with group names for each three digits</div>
    </div>
  );
}
