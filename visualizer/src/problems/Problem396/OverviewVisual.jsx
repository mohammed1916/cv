export default function OverviewVisual() {
  const f = [25, 16, 23, 26];
  return (
    <div className="ov396" role="img" aria-label="Each rotation changes F by the sum of all values minus n times the value that wrapped to the front, so each step is one constant-time update">
      <style>{`
.ov396 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov396 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov396 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov396 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov396 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov396 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov396 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov396-hl 6s infinite; }
.ov396 .k0 { animation-delay: 0s; } .ov396 .k1 { animation-delay: 2s; } .ov396 .k2 { animation-delay: 4s; }
.ov396 .mv { fill: var(--primary); animation: ov396-hl 6s infinite; opacity: 0.35; }
.ov396-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov396-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov396-cap 6s infinite; }
.ov396-cap.k1 { animation-delay: 2s; } .ov396-cap.k2 { animation-delay: 4s; }
.ov396-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov396-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov396-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov396 .hl, .ov396 .mv, .ov396-cap { animation: none; }
  .ov396 .hl, .ov396 .mv { opacity: 1; }
  .ov396-caps { display: flex; flex-direction: column; }
  .ov396-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {f.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={10 + i * 90} y="30" width="76" height="40" rx="8" /><text className="tx" x={48 + i * 90} y="55">{"F" + i + "=" + v}</text></g>)}
        <text className="dm" x="190" y="110">F(k+1) = F(k) + 15 - 4 × last value</text>
        <text className="dm" x="190" y="130">largest F is 26, at rotation 3</text>
      </svg>
      <div className="ov396-caps">
        <span className="ov396-cap">F(0) = 25 for the array [4, 3, 2, 6] as given</span>
        <span className="ov396-cap k1">Each rotation moves the last value to the front, so F changes by 15 - 4 × that value</span>
        <span className="ov396-cap k2">F(3) = 26 is the largest of the four rotations: the answer</span>
      </div>
      <div className="ov396-goal">Goal: maximum rotation function in O(n) using the recurrence</div>
    </div>
  );
}
