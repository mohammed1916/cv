export default function OverviewVisual() {
  return (
    <figure className="o3249" aria-label="Nodes whose child subtrees all have the same size">
      <style>{`
.o3249 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3249 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3249 .o3249-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3249 .o3249-c { fill: var(--surface2); stroke: var(--border); }
.o3249 .o3249-hot { fill: var(--primary); }
.o3249 .o3249-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3249 .o3249-g { fill: var(--primary); opacity: 0.25; animation: o3249pulse 2.4s ease-in-out infinite; }
.o3249 .o3249-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3249draw 3.2s ease-in-out infinite; }
.o3249 .o3249-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3249 .o3249-sq { fill: var(--surface2); stroke: var(--border); }
.o3249 .o3249-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3249in 4s ease-in-out infinite; }
.o3249 .o3249-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3249 .o3249-dot { fill: var(--primary); }
.o3249 .o3249-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3249grow 2.8s ease-in-out infinite alternate; }
.o3249 .o3249-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3249flip 2.4s steps(2, jump-none) infinite; }
.o3249 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3249pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3249draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3249in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3249grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3249flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3249 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Nodes whose child subtrees all have the same size">
        <g transform="translate(0,0)"><line x1="200" y1="25" x2="120" y2="85" pathLength="1" className="o3249-e" /><line x1="200" y1="25" x2="280" y2="85" pathLength="1" className="o3249-e" /><line x1="120" y1="85" x2="80" y2="140" pathLength="1" className="o3249-e" /><line x1="120" y1="85" x2="160" y2="140" pathLength="1" className="o3249-e" /><circle cx="200" cy="25" r="15" className="o3249-nd" /><text x="200" y="29" className="o3249-t" textAnchor="middle">0</text><circle cx="120" cy="85" r="15" className="o3249-nd" /><text x="120" y="89" className="o3249-t" textAnchor="middle">1</text><circle cx="280" cy="85" r="15" className="o3249-nd" /><text x="280" y="89" className="o3249-t" textAnchor="middle">2</text><circle cx="80" cy="140" r="15" className="o3249-nd" /><text x="80" y="144" className="o3249-t" textAnchor="middle">3</text><circle cx="160" cy="140" r="15" className="o3249-nd" /><text x="160" y="144" className="o3249-t" textAnchor="middle">4</text></g>
      </svg>
      <figcaption className="ov-cap">Find nodes whose child subtrees match in size.</figcaption>
    </figure>
  )
}
