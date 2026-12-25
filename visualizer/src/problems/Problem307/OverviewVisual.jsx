export default function OverviewVisual() {
  const vals = [3, 2, 5, 1];
  return (
    <div className="ov307" role="img" aria-label="A Fenwick tree stores partial sums over power-of-two spans; an update adds its change to every span that covers the index, and a prefix sum walks down the same spans">
      <style>{`
.ov307 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov307 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov307 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov307 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov307 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov307 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov307 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov307-hl 6s infinite; }
.ov307 .k0 { animation-delay: 0s; } .ov307 .k1 { animation-delay: 2s; } .ov307 .k2 { animation-delay: 4s; }
.ov307 .mv { fill: var(--primary); animation: ov307-hl 6s infinite; opacity: 0.35; }
.ov307-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov307-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov307-cap 6s infinite; }
.ov307-cap.k1 { animation-delay: 2s; } .ov307-cap.k2 { animation-delay: 4s; }
.ov307-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov307-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov307-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov307 .hl, .ov307 .mv, .ov307-cap { animation: none; }
  .ov307 .hl, .ov307 .mv { opacity: 1; }
  .ov307-caps { display: flex; flex-direction: column; }
  .ov307-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {vals.map((v, i) => <g key={i}><rect className="bx" x={10 + i * 90} y="100" width="80" height="30" rx="6" /><text className="tx" x={50 + i * 90} y="120">{v}</text></g>)}
        <rect className="hl k0" x="10" y="20" width="170" height="30" rx="6" />
        <rect className="hl k1" x="10" y="54" width="80" height="30" rx="6" />
        <rect className="hl k2" x="180" y="54" width="80" height="30" rx="6" />
        <text className="dm" x="190" y="144">update index 2 by +4: every covering span gains +4</text>
      </svg>
      <div className="ov307-caps">
        <span className="ov307-cap">Each span stores the sum of a power-of-two block of values</span>
        <span className="ov307-cap k1">Update index 2 by +4: the spans that cover index 2 all gain +4</span>
        <span className="ov307-cap k2">A range sum now reads a few spans, not every value</span>
      </div>
      <div className="ov307-goal">Goal: point update and range sum in O(log n)</div>
    </div>
  );
}
