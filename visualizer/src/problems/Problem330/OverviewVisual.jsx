export default function OverviewVisual() {
  const nums = [1, 3];
  return (
    <div className="ov330" role="img" aria-label="Keep the smallest value not yet reachable; when the next number is too big, add that value as a patch, which doubles the reachable range">
      <style>{`
.ov330 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov330 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov330 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov330 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov330 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov330 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov330 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov330-hl 6s infinite; }
.ov330 .k0 { animation-delay: 0s; } .ov330 .k1 { animation-delay: 2s; } .ov330 .k2 { animation-delay: 4s; }
.ov330 .mv { fill: var(--primary); animation: ov330-hl 6s infinite; opacity: 0.35; }
.ov330-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov330-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov330-cap 6s infinite; }
.ov330-cap.k1 { animation-delay: 2s; } .ov330-cap.k2 { animation-delay: 4s; }
.ov330-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov330-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov330-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov330 .hl, .ov330 .mv, .ov330-cap { animation: none; }
  .ov330 .hl, .ov330 .mv { opacity: 1; }
  .ov330-caps { display: flex; flex-direction: column; }
  .ov330-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className="bx hl k0" x={20 + i * 70} y="14" width="54" height="34" rx="6" /><text className="tx" x={47 + i * 70} y="37">{v}</text></g>)}
        <rect className="hl k1" x="160" y="14" width="54" height="34" rx="6" />
        <text className="tx" x="187" y="37">2</text>
        <text className="dm" x="190" y="78">patch 2 added: reachable 1 to 6 after the patch</text>
        <rect className="hl k2" x="20" y="96" width="340" height="30" rx="8" />
        <text className="tx" x="190" y="116">n = 6 is reachable: 1 patch needed</text>
      </svg>
      <div className="ov330-caps">
        <span className="ov330-cap">miss starts at 1; nums[0] = 1 covers it, so miss becomes 2</span>
        <span className="ov330-cap k1">3 is bigger than miss = 2, so add a patch 2 instead (1 patch)</span>
        <span className="ov330-cap k2">With the patch every value 1..6 is covered: answer 1</span>
      </div>
      <div className="ov330-goal">Goal: fewest patches so every number up to n is a subset sum</div>
    </div>
  );
}
