export default function OverviewVisual() {
  return (
    <figure className="o3112" aria-label="Earliest arrival times, with nodes that disappear at deadlines">
      <style>{`
.o3112 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3112 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3112 .o3112-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3112 .o3112-c { fill: var(--surface2); stroke: var(--border); }
.o3112 .o3112-hot { fill: var(--primary); }
.o3112 .o3112-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3112 .o3112-g { fill: var(--primary); opacity: 0.25; animation: o3112pulse 2.4s ease-in-out infinite; }
.o3112 .o3112-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3112draw 3.2s ease-in-out infinite; }
.o3112 .o3112-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3112 .o3112-sq { fill: var(--surface2); stroke: var(--border); }
.o3112 .o3112-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3112in 4s ease-in-out infinite; }
.o3112 .o3112-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3112 .o3112-dot { fill: var(--primary); }
.o3112 .o3112-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3112grow 2.8s ease-in-out infinite alternate; }
.o3112 .o3112-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3112flip 2.4s steps(2, jump-none) infinite; }
.o3112 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3112pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3112draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3112in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3112grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3112flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3112 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Earliest arrival times, with nodes that disappear at deadlines">
        <g transform="translate(60,0)"><line x1="60" y1="20" x2="190" y2="20" pathLength="1" className="o3112-e" /><line x1="60" y1="20" x2="60" y2="110" pathLength="1" className="o3112-e" /><line x1="190" y1="20" x2="190" y2="110" pathLength="1" className="o3112-e" /><line x1="60" y1="110" x2="190" y2="110" pathLength="1" className="o3112-e" /><circle cx="60" cy="20" r="15" className="o3112-nd" /><text x="60" y="24" className="o3112-t" textAnchor="middle">0</text><circle cx="190" cy="20" r="15" className="o3112-nd" /><text x="190" y="24" className="o3112-t" textAnchor="middle">1</text><circle cx="60" cy="110" r="15" className="o3112-nd" /><text x="60" y="114" className="o3112-t" textAnchor="middle">2</text><circle cx="190" cy="110" r="15" className="o3112-nd" /><text x="190" y="114" className="o3112-t" textAnchor="middle">3</text></g>
      </svg>
      <figcaption className="ov-cap">Find the earliest arrival at each node before it disappears.</figcaption>
    </figure>
  )
}
