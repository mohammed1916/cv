export default function OverviewVisual() {
  const arr = [1, 2];
  return (
    <div className="ov380" role="img" aria-label="A list holds the values and a map holds each value's index; deleting swaps the target with the last element, so removal is O(1)">
      <style>{`
.ov380 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov380 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov380 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov380 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov380 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov380 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov380 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov380-hl 6s infinite; }
.ov380 .k0 { animation-delay: 0s; } .ov380 .k1 { animation-delay: 2s; } .ov380 .k2 { animation-delay: 4s; }
.ov380 .mv { fill: var(--primary); animation: ov380-hl 6s infinite; opacity: 0.35; }
.ov380-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov380-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov380-cap 6s infinite; }
.ov380-cap.k1 { animation-delay: 2s; } .ov380-cap.k2 { animation-delay: 4s; }
.ov380-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov380-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov380-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov380 .hl, .ov380 .mv, .ov380-cap { animation: none; }
  .ov380 .hl, .ov380 .mv { opacity: 1; }
  .ov380-caps { display: flex; flex-direction: column; }
  .ov380-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {arr.map((v, i) => <g key={i}><rect className={"bx hl k" + i} x={20 + i * 70} y="20" width="56" height="36" rx="6" /><text className="tx" x={48 + i * 70} y="44">{v}</text><text className="dm" x={48 + i * 70} y="72">{"index " + i}</text></g>)}
        <text className="dm" x="190" y="104">remove 1: move the last value 2 into slot 0, then pop the end</text>
        <rect className="hl k2" x="20" y="116" width="200" height="26" rx="8" />
        <text className="tx" x="120" y="134">array [2], map {"{2: 0}"}</text>
      </svg>
      <div className="ov380-caps">
        <span className="ov380-cap">Insert 1 and 2: the array is [1, 2] and the map records each index</span>
        <span className="ov380-cap k1">Remove 1: its index is 0; copy the last value 2 into that slot</span>
        <span className="ov380-cap k2">Pop the last cell and update the map: array [2], map {"{2: 0}"}</span>
      </div>
      <div className="ov380-goal">Goal: insert, delete and random pick in expected O(1)</div>
    </div>
  );
}
