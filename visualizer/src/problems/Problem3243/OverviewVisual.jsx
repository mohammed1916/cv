export default function OverviewVisual() {
  return (
    <figure className="o3243" aria-label="Shortest path after each forward road is added">
      <style>{`
.o3243 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3243 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3243 .o3243-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3243 .o3243-c { fill: var(--surface2); stroke: var(--border); }
.o3243 .o3243-hot { fill: var(--primary); }
.o3243 .o3243-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3243 .o3243-g { fill: var(--primary); opacity: 0.25; animation: o3243pulse 2.4s ease-in-out infinite; }
.o3243 .o3243-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3243draw 3.2s ease-in-out infinite; }
.o3243 .o3243-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3243 .o3243-sq { fill: var(--surface2); stroke: var(--border); }
.o3243 .o3243-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3243in 4s ease-in-out infinite; }
.o3243 .o3243-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3243 .o3243-dot { fill: var(--primary); }
.o3243 .o3243-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3243grow 2.8s ease-in-out infinite alternate; }
.o3243 .o3243-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3243flip 2.4s steps(2, jump-none) infinite; }
.o3243 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3243pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3243draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3243in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3243grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3243flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3243 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Shortest path after each forward road is added">
        <g transform="translate(0,0)"><line x1="40" y1="70" x2="150" y2="30" pathLength="1" className="o3243-e" /><line x1="150" y1="30" x2="260" y2="70" pathLength="1" className="o3243-e" /><line x1="260" y1="70" x2="370" y2="70" pathLength="1" className="o3243-e" /><circle cx="40" cy="70" r="15" className="o3243-nd" /><text x="40" y="74" className="o3243-t" textAnchor="middle">0</text><circle cx="150" cy="30" r="15" className="o3243-nd" /><text x="150" y="34" className="o3243-t" textAnchor="middle">1</text><circle cx="260" cy="70" r="15" className="o3243-nd" /><text x="260" y="74" className="o3243-t" textAnchor="middle">2</text><circle cx="370" cy="70" r="15" className="o3243-nd" /><text x="370" y="74" className="o3243-t" textAnchor="middle">3</text></g>
      </svg>
      <figcaption className="ov-cap">Update the shortest path after each new road.</figcaption>
    </figure>
  )
}
