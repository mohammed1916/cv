export default function OverviewVisual() {
  const vals = [3, 2, 1, 2];
  return (
    <div className="ov414" role="img" aria-label="Keep the three largest distinct values in ordered slots; a value already in the slots is skipped, and a larger one shifts the slots down">
      <style>{`
.ov414 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov414 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov414 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov414 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov414 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov414 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov414 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov414-hl 6s infinite; }
.ov414 .k0 { animation-delay: 0s; } .ov414 .k1 { animation-delay: 2s; } .ov414 .k2 { animation-delay: 4s; }
.ov414 .mv { fill: var(--primary); animation: ov414-hl 6s infinite; opacity: 0.35; }
.ov414-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov414-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov414-cap 6s infinite; }
.ov414-cap.k1 { animation-delay: 2s; } .ov414-cap.k2 { animation-delay: 4s; }
.ov414-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov414-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov414-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov414 .hl, .ov414 .mv, .ov414-cap { animation: none; }
  .ov414 .hl, .ov414 .mv { opacity: 1; }
  .ov414-caps { display: flex; flex-direction: column; }
  .ov414-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {vals.map((v, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={10 + i * 88} y="16" width="60" height="34" rx="6" /><text className="tx" x={40 + i * 88} y="39">{v}</text></g>)}
        <text className="dm" x="190" y="88">slots: [3, 2, 1] after the first three values</text>
        <text className="dm" x="190" y="108">the second 2 is a repeat, so it is skipped</text>
      </svg>
      <div className="ov414-caps">
        <span className="ov414-cap">Values 3, 2, 1 fill the three slots in order</span>
        <span className="ov414-cap k1">The next 2 is already in the slots: ignore it as a duplicate</span>
        <span className="ov414-cap k2">The third largest distinct value is 1: return it</span>
      </div>
      <div className="ov414-goal">Goal: third distinct maximum in one pass with three slots</div>
    </div>
  );
}
