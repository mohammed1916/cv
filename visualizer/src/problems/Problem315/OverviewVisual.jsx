export default function OverviewVisual() {
  const nums = [5, 2, 6, 1];
  const counts = [2, 1, 1, 0];
  return (
    <div className="ov315" role="img" aria-label="Scan right to left; each value asks how many smaller values are already inserted, then inserts itself into a sorted structure">
      <style>{`
.ov315 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov315 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov315 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov315 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov315 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov315 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov315 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov315-hl 6s infinite; }
.ov315 .k0 { animation-delay: 0s; } .ov315 .k1 { animation-delay: 2s; } .ov315 .k2 { animation-delay: 4s; }
.ov315 .mv { fill: var(--primary); animation: ov315-hl 6s infinite; opacity: 0.35; }
.ov315-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov315-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov315-cap 6s infinite; }
.ov315-cap.k1 { animation-delay: 2s; } .ov315-cap.k2 { animation-delay: 4s; }
.ov315-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov315-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov315-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov315 .hl, .ov315 .mv, .ov315-cap { animation: none; }
  .ov315 .hl, .ov315 .mv { opacity: 1; }
  .ov315-caps { display: flex; flex-direction: column; }
  .ov315-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {nums.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, 3 - i)} x={10 + i * 80} y="10" width="60" height="34" rx="6" /><text className="tx" x={40 + i * 80} y="33">{v}</text><text className="dm" x={40 + i * 80} y="62">{"ans " + counts[i]}</text></g>)}
        <text className="dm" x="190" y="112">from the right: 1 has 0 smaller after it, 6 has 1, 2 has 1, 5 has 2</text>
      </svg>
      <div className="ov315-caps">
        <span className="ov315-cap">Start from the right end: 1 has nothing smaller to its right, count 0</span>
        <span className="ov315-cap k1">6 has 1 smaller value (1) inserted before it, count 1</span>
        <span className="ov315-cap k2">At 5 the smaller values 2 and 1 are already there, count 2: answer [2, 1, 1, 0]</span>
      </div>
      <div className="ov315-goal">Goal: for each value, count smaller values to its right with a Fenwick tree</div>
    </div>
  );
}
