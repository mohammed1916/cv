export default function OverviewVisual() {
  return (
    <figure className="o3123" aria-label="Edges that lie on some shortest path to the last node">
      <style>{`
.o3123 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3123 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3123 .o3123-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3123 .o3123-c { fill: var(--surface2); stroke: var(--border); }
.o3123 .o3123-hot { fill: var(--primary); }
.o3123 .o3123-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3123 .o3123-g { fill: var(--primary); opacity: 0.25; animation: o3123pulse 2.4s ease-in-out infinite; }
.o3123 .o3123-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3123draw 3.2s ease-in-out infinite; }
.o3123 .o3123-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3123 .o3123-sq { fill: var(--surface2); stroke: var(--border); }
.o3123 .o3123-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3123in 4s ease-in-out infinite; }
.o3123 .o3123-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3123 .o3123-dot { fill: var(--primary); }
.o3123 .o3123-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3123grow 2.8s ease-in-out infinite alternate; }
.o3123 .o3123-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3123flip 2.4s steps(2, jump-none) infinite; }
.o3123 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3123pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3123draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3123in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3123grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3123flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3123 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Edges that lie on some shortest path to the last node">
        <g transform="translate(60,0)"><line x1="50" y1="60" x2="150" y2="20" pathLength="1" className="o3123-e" /><line x1="50" y1="60" x2="150" y2="110" pathLength="1" className="o3123-e" /><line x1="150" y1="20" x2="260" y2="60" pathLength="1" className="o3123-e" /><line x1="150" y1="110" x2="260" y2="60" pathLength="1" className="o3123-e" /><line x1="150" y1="20" x2="150" y2="110" pathLength="1" className="o3123-e" /><circle cx="50" cy="60" r="15" className="o3123-nd" /><text x="50" y="64" className="o3123-t" textAnchor="middle">0</text><circle cx="150" cy="20" r="15" className="o3123-nd" /><text x="150" y="24" className="o3123-t" textAnchor="middle">1</text><circle cx="150" cy="110" r="15" className="o3123-nd" /><text x="150" y="114" className="o3123-t" textAnchor="middle">2</text><circle cx="260" cy="60" r="15" className="o3123-nd" /><text x="260" y="64" className="o3123-t" textAnchor="middle">3</text></g>
      </svg>
      <figcaption className="ov-cap">Mark each edge that some shortest route uses.</figcaption>
    </figure>
  )
}
