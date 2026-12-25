export default function OverviewVisual() {
  return (
    <figure className="o3108" aria-label="Walks may repeat edges, and the cost is the AND of the weights used">
      <style>{`
.o3108 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3108 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3108 .o3108-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3108 .o3108-c { fill: var(--surface2); stroke: var(--border); }
.o3108 .o3108-hot { fill: var(--primary); }
.o3108 .o3108-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3108 .o3108-g { fill: var(--primary); opacity: 0.25; animation: o3108pulse 2.4s ease-in-out infinite; }
.o3108 .o3108-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3108draw 3.2s ease-in-out infinite; }
.o3108 .o3108-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3108 .o3108-sq { fill: var(--surface2); stroke: var(--border); }
.o3108 .o3108-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3108in 4s ease-in-out infinite; }
.o3108 .o3108-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3108 .o3108-dot { fill: var(--primary); }
.o3108 .o3108-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3108grow 2.8s ease-in-out infinite alternate; }
.o3108 .o3108-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3108flip 2.4s steps(2, jump-none) infinite; }
.o3108 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3108pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3108draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3108in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3108grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3108flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3108 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Walks may repeat edges, and the cost is the AND of the weights used">
        <g transform="translate(60,0)"><line x1="60" y1="20" x2="200" y2="20" pathLength="1" className="o3108-e" /><line x1="200" y1="20" x2="130" y2="110" pathLength="1" className="o3108-e" /><line x1="130" y1="110" x2="60" y2="20" pathLength="1" className="o3108-e" /><circle cx="60" cy="20" r="15" className="o3108-nd" /><text x="60" y="24" className="o3108-t" textAnchor="middle">0</text><circle cx="200" cy="20" r="15" className="o3108-nd" /><text x="200" y="24" className="o3108-t" textAnchor="middle">1</text><circle cx="130" cy="110" r="15" className="o3108-nd" /><text x="130" y="114" className="o3108-t" textAnchor="middle">2</text></g>
      </svg>
      <figcaption className="ov-cap">Walk the edges and pay the bitwise AND of their weights.</figcaption>
    </figure>
  )
}
