export default function OverviewVisual() {
  return (
    <figure className="o3102" aria-label="Remove one point, then measure the largest distance among the rest">
      <style>{`
.o3102 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3102 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3102 .o3102-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3102 .o3102-c { fill: var(--surface2); stroke: var(--border); }
.o3102 .o3102-hot { fill: var(--primary); }
.o3102 .o3102-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3102 .o3102-g { fill: var(--primary); opacity: 0.25; animation: o3102pulse 2.4s ease-in-out infinite; }
.o3102 .o3102-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3102draw 3.2s ease-in-out infinite; }
.o3102 .o3102-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3102 .o3102-sq { fill: var(--surface2); stroke: var(--border); }
.o3102 .o3102-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3102in 4s ease-in-out infinite; }
.o3102 .o3102-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3102 .o3102-dot { fill: var(--primary); }
.o3102 .o3102-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3102grow 2.8s ease-in-out infinite alternate; }
.o3102 .o3102-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3102flip 2.4s steps(2, jump-none) infinite; }
.o3102 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3102pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3102draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3102in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3102grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3102flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3102 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Remove one point, then measure the largest distance among the rest">
        <g transform="translate(60,0)"><line x1="60" y1="30" x2="180" y2="30" pathLength="1" className="o3102-e" /><line x1="180" y1="30" x2="180" y2="110" pathLength="1" className="o3102-e" /><line x1="180" y1="110" x2="60" y2="110" pathLength="1" className="o3102-e" /><line x1="60" y1="110" x2="60" y2="30" pathLength="1" className="o3102-e" /><line x1="60" y1="30" x2="180" y2="110" pathLength="1" className="o3102-e" /><circle cx="60" cy="30" r="15" className="o3102-nd" /><text x="60" y="34" className="o3102-t" textAnchor="middle">A</text><circle cx="180" cy="30" r="15" className="o3102-nd" /><text x="180" y="34" className="o3102-t" textAnchor="middle">B</text><circle cx="60" cy="110" r="15" className="o3102-nd" /><text x="60" y="114" className="o3102-t" textAnchor="middle">C</text><circle cx="180" cy="110" r="15" className="o3102-nd" /><text x="180" y="114" className="o3102-t" textAnchor="middle">D</text></g>
      </svg>
      <figcaption className="ov-cap">Remove one point and minimise the largest distance left.</figcaption>
    </figure>
  )
}
