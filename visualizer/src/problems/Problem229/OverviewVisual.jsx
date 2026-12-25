export default function OverviewVisual() {
  const nums = [1, 1, 2, 3, 2, 2, 4];
  return (
    <div className="ov229" role="img" aria-label="Two vote slots track candidates; after the pass, each survivor is counted to confirm it appears more than n/3 times">
      <style>{`
.ov229 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov229 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov229 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov229 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov229 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov229 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov229 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov229-hl 6s infinite; }
.ov229 .k0 { animation-delay: 0s; } .ov229 .k1 { animation-delay: 2s; } .ov229 .k2 { animation-delay: 4s; }
.ov229 .mv { fill: var(--primary); animation: ov229-hl 6s infinite; opacity: 0.35; }
.ov229-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov229-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov229-cap 6s infinite; }
.ov229-cap.k1 { animation-delay: 2s; } .ov229-cap.k2 { animation-delay: 4s; }
.ov229-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov229-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov229-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov229 .hl, .ov229 .mv, .ov229-cap { animation: none; }
  .ov229 .hl, .ov229 .mv { opacity: 1; }
  .ov229-caps { display: flex; flex-direction: column; }
  .ov229-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className="bx" x={8 + i * 50} y="6" width="40" height="34" rx="6" /><text className="tx" x={28 + i * 50} y="29">{v}</text></g>)}
        <rect className="hl k0" x="60" y="60" width="130" height="40" rx="8" />
        <text className="tx" x="125" y="85">slots: 1 (2), 3 (1)</text>
        <rect className="hl k1" x="200" y="60" width="130" height="40" rx="8" />
        <text className="tx" x="265" y="85">slots: 2 (2), 3 (0)</text>
        <rect className="hl k2" x="100" y="110" width="180" height="32" rx="8" />
        <text className="tx" x="190" y="131">2 appears 3 times, more than 7/3</text>
      </svg>
      <div className="ov229-caps">
        <span className="ov229-cap">Votes for 1 and 3 fill the two slots; 2 then cancels them one by one</span>
        <span className="ov229-cap k1">After the pass, the surviving candidate is 2</span>
        <span className="ov229-cap k2">Count 2 in the list: 3 times, which is more than n/3, so answer [2]</span>
      </div>
      <div className="ov229-goal">Goal: find every value that appears more than n/3 times in one pass and two slots</div>
    </div>
  );
}
