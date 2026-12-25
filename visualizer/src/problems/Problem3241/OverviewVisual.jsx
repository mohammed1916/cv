export default function OverviewVisual() {
  return (
    <figure className="o3241" aria-label="Mark times spread from neighbours through a tree">
      <style>{`
.o3241 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3241 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3241 .o3241-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3241 .o3241-c { fill: var(--surface2); stroke: var(--border); }
.o3241 .o3241-hot { fill: var(--primary); }
.o3241 .o3241-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3241 .o3241-g { fill: var(--primary); opacity: 0.25; animation: o3241pulse 2.4s ease-in-out infinite; }
.o3241 .o3241-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3241draw 3.2s ease-in-out infinite; }
.o3241 .o3241-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3241 .o3241-sq { fill: var(--surface2); stroke: var(--border); }
.o3241 .o3241-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3241in 4s ease-in-out infinite; }
.o3241 .o3241-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3241 .o3241-dot { fill: var(--primary); }
.o3241 .o3241-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3241grow 2.8s ease-in-out infinite alternate; }
.o3241 .o3241-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3241flip 2.4s steps(2, jump-none) infinite; }
.o3241 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3241pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3241draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3241in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3241grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3241flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3241 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Mark times spread from neighbours through a tree">
        <g transform="translate(0,0)"><line x1="200" y1="25" x2="120" y2="85" pathLength="1" className="o3241-e" /><line x1="200" y1="25" x2="280" y2="85" pathLength="1" className="o3241-e" /><line x1="120" y1="85" x2="80" y2="140" pathLength="1" className="o3241-e" /><line x1="120" y1="85" x2="160" y2="140" pathLength="1" className="o3241-e" /><circle cx="200" cy="25" r="15" className="o3241-nd" /><text x="200" y="29" className="o3241-t" textAnchor="middle">0</text><circle cx="120" cy="85" r="15" className="o3241-nd" /><text x="120" y="89" className="o3241-t" textAnchor="middle">1</text><circle cx="280" cy="85" r="15" className="o3241-nd" /><text x="280" y="89" className="o3241-t" textAnchor="middle">2</text><circle cx="80" cy="140" r="15" className="o3241-nd" /><text x="80" y="144" className="o3241-t" textAnchor="middle">3</text><circle cx="160" cy="140" r="15" className="o3241-nd" /><text x="160" y="144" className="o3241-t" textAnchor="middle">4</text></g>
      </svg>
      <figcaption className="ov-cap">Find when each node is marked as it spreads.</figcaption>
    </figure>
  )
}
