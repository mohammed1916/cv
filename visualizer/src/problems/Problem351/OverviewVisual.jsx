export default function OverviewVisual() {
  const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const pos = (k) => [30 + ((k - 1) % 3) * 56, 28 + Math.floor((k - 1) / 3) * 50];
  return (
    <div className="ov351" role="img" aria-label="Walk a 3 by 3 keypad; a move that jumps over a middle key is allowed only when that key was already visited">
      <style>{`
.ov351 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov351 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov351 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov351 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov351 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov351 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov351 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov351-hl 6s infinite; }
.ov351 .k0 { animation-delay: 0s; } .ov351 .k1 { animation-delay: 2s; } .ov351 .k2 { animation-delay: 4s; }
.ov351 .mv { fill: var(--primary); animation: ov351-hl 6s infinite; opacity: 0.35; }
.ov351-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov351-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov351-cap 6s infinite; }
.ov351-cap.k1 { animation-delay: 2s; } .ov351-cap.k2 { animation-delay: 4s; }
.ov351-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov351-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov351-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov351 .hl, .ov351 .mv, .ov351-cap { animation: none; }
  .ov351 .hl, .ov351 .mv { opacity: 1; }
  .ov351-caps { display: flex; flex-direction: column; }
  .ov351-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 180">
        {keys.map(k => <g key={k}><circle className={"bx" + (k === 1 || k === 2 || k === 3 ? " hl k" + (k - 1) : "")} cx={pos(k)[0]} cy={pos(k)[1]} r="16" /><text className="tx" x={pos(k)[0]} y={pos(k)[1] + 5}>{k}</text></g>)}
        <text className="dm" x="250" y="40">1 → 2 → 3: 2 is visited</text>
        <text className="dm" x="250" y="60">so 1 → 3 over 2 is allowed</text>
        <text className="dm" x="250" y="92">1 → 3 with 2 unvisited</text>
        <text className="dm" x="250" y="112">is blocked: that jump is not valid</text>
      </svg>
      <div className="ov351-caps">
        <span className="ov351-cap">Start at 1, step to 2, then 3: the path so far is 1, 2, 3</span>
        <span className="ov351-cap k1">Once 2 was visited, the jump from 1 to 3 over it is legal as a later move</span>
        <span className="ov351-cap k2">Count every visited path of the requested length, with DFS and a bitmask of visited keys</span>
      </div>
      <div className="ov351-goal">Goal: count unlock patterns of a given length under the jump rule</div>
    </div>
  );
}
