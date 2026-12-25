export default function OverviewVisual() {
  const s = ["e", "c", "e", "b", "a"];
  return (
    <div className="ov340" role="img" aria-label="Expand a window one character at a time, count the letters inside, and shrink from the left whenever the distinct count goes above k">
      <style>{`
.ov340 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov340 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov340 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov340 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov340 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov340 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov340 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov340-hl 6s infinite; }
.ov340 .k0 { animation-delay: 0s; } .ov340 .k1 { animation-delay: 2s; } .ov340 .k2 { animation-delay: 4s; }
.ov340 .mv { fill: var(--primary); animation: ov340-hl 6s infinite; opacity: 0.35; }
.ov340-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov340-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov340-cap 6s infinite; }
.ov340-cap.k1 { animation-delay: 2s; } .ov340-cap.k2 { animation-delay: 4s; }
.ov340-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov340-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov340-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov340 .hl, .ov340 .mv, .ov340-cap { animation: none; }
  .ov340 .hl, .ov340 .mv { opacity: 1; }
  .ov340-caps { display: flex; flex-direction: column; }
  .ov340-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {s.map((c, i) => <g key={i}><rect className={"bx" + (i < 3 ? " hl k" + Math.min(2, i) : "")} x={10 + i * 70} y="16" width="56" height="34" rx="6" /><text className="tx" x={38 + i * 70} y="39">{c}</text></g>)}
        <rect className="hl k2" x="10" y="8" width="210" height="50" rx="10" />
        <text className="dm" x="190" y="92">window "ece" has 2 distinct letters (k = 2): length 3 is the best</text>
      </svg>
      <div className="ov340-caps">
        <span className="ov340-cap">Expand the window: "e", then "ec", then "ece" (2 distinct: e and c)</span>
        <span className="ov340-cap k1">Adding b would make 3 distinct letters, so shrink from the left</span>
        <span className="ov340-cap k2">The longest valid window with at most 2 distinct letters is "ece", length 3</span>
      </div>
      <div className="ov340-goal">Goal: longest substring with at most k distinct characters in O(n)</div>
    </div>
  );
}
