export default function OverviewVisual() {
  const steps = [[1, 16, 8, "64 > 16: go left"], [1, 7, 4, "16 = 16: found"]];
  return (
    <div className="ov367" role="img" aria-label="Binary search on the root from 1 to num; square the middle guess and discard the half that cannot contain the root">
      <style>{`
.ov367 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov367 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov367 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov367 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov367 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov367 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov367 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov367-hl 6s infinite; }
.ov367 .k0 { animation-delay: 0s; } .ov367 .k1 { animation-delay: 2s; } .ov367 .k2 { animation-delay: 4s; }
.ov367 .mv { fill: var(--primary); animation: ov367-hl 6s infinite; opacity: 0.35; }
.ov367-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov367-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov367-cap 6s infinite; }
.ov367-cap.k1 { animation-delay: 2s; } .ov367-cap.k2 { animation-delay: 4s; }
.ov367-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov367-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov367-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov367 .hl, .ov367 .mv, .ov367-cap { animation: none; }
  .ov367 .hl, .ov367 .mv { opacity: 1; }
  .ov367-caps { display: flex; flex-direction: column; }
  .ov367-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {steps.map((s, i) => <g key={i}><rect className={"bx hl k" + i} x="20" y={14 + i * 52} width="340" height="42" rx="8" /><text className="tx" x="60" y={40 + i * 52}>{"lo " + s[0] + " hi " + s[1]}</text><text className="dm" x="200" y={40 + i * 52}>{"mid " + s[2] + ": " + s[3]}</text></g>)}
        <text className="dm" x="190" y="130">16 is a perfect square: return true</text>
      </svg>
      <div className="ov367-caps">
        <span className="ov367-cap">Search range [1, 16]: mid 8 squared is 64, too large</span>
        <span className="ov367-cap k1">Range [1, 7]: mid 4 squared is 16, equal to num</span>
        <span className="ov367-cap k2">So 16 is a perfect square, return true</span>
      </div>
      <div className="ov367-goal">Goal: decide perfect square in O(log n) without using sqrt</div>
    </div>
  );
}
