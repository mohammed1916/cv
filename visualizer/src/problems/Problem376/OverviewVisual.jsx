export default function OverviewVisual() {
  const nums = [1, 7, 4, 9, 2, 5];
  return (
    <div className="ov376" role="img" aria-label="Count runs that alternate up and down; a new value extends the wiggle when its direction flips from the previous one">
      <style>{`
.ov376 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov376 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov376 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov376 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov376 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov376 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov376 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov376-hl 6s infinite; }
.ov376 .k0 { animation-delay: 0s; } .ov376 .k1 { animation-delay: 2s; } .ov376 .k2 { animation-delay: 4s; }
.ov376 .mv { fill: var(--primary); animation: ov376-hl 6s infinite; opacity: 0.35; }
.ov376-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov376-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov376-cap 6s infinite; }
.ov376-cap.k1 { animation-delay: 2s; } .ov376-cap.k2 { animation-delay: 4s; }
.ov376-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov376-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov376-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov376 .hl, .ov376 .mv, .ov376-cap { animation: none; }
  .ov376 .hl, .ov376 .mv { opacity: 1; }
  .ov376-caps { display: flex; flex-direction: column; }
  .ov376-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {nums.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, Math.floor(i / 2))} x={10 + i * 60} y="16" width="46" height="34" rx="6" /><text className="tx" x={33 + i * 60} y="39">{v}</text>{i > 0 ? <text className="dm" x={33 + i * 60} y="66">{nums[i] > nums[i - 1] ? "▲" : "▼"}</text> : null}</g>)}
        <text className="dm" x="190" y="110">up, down, up, down, up: every step alternates</text>
      </svg>
      <div className="ov376-caps">
        <span className="ov376-cap">1 → 7 is up, the first wiggle</span>
        <span className="ov376-cap k1">7 → 4 is down, the direction flips, so it counts</span>
        <span className="ov376-cap k2">Every step alternates; the full sequence is a wiggle of length 6</span>
      </div>
      <div className="ov376-goal">Goal: longest subsequence whose differences alternate in sign</div>
    </div>
  );
}
