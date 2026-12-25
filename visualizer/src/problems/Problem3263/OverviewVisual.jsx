export default function OverviewVisual() {
  return (
    <figure className="o3263" aria-label="Convert a doubly linked list into an array in head-to-tail order">
      <style>{`
.o3263 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3263 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3263 .o3263-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3263 .o3263-c { fill: var(--surface2); stroke: var(--border); }
.o3263 .o3263-hot { fill: var(--primary); }
.o3263 .o3263-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3263 .o3263-g { fill: var(--primary); opacity: 0.25; animation: o3263pulse 2.4s ease-in-out infinite; }
.o3263 .o3263-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3263draw 3.2s ease-in-out infinite; }
.o3263 .o3263-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3263 .o3263-sq { fill: var(--surface2); stroke: var(--border); }
.o3263 .o3263-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3263in 4s ease-in-out infinite; }
.o3263 .o3263-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3263 .o3263-dot { fill: var(--primary); }
.o3263 .o3263-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3263grow 2.8s ease-in-out infinite alternate; }
.o3263 .o3263-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3263flip 2.4s steps(2, jump-none) infinite; }
.o3263 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3263pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3263draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3263in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3263grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3263flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3263 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Convert a doubly linked list into an array in head-to-tail order">
        <g transform="translate(0,0)"><line x1="40" y1="60" x2="140" y2="60" pathLength="1" className="o3263-e" /><line x1="140" y1="60" x2="240" y2="60" pathLength="1" className="o3263-e" /><line x1="240" y1="60" x2="340" y2="60" pathLength="1" className="o3263-e" /><circle cx="40" cy="60" r="15" className="o3263-nd" /><text x="40" y="64" className="o3263-t" textAnchor="middle">1</text><circle cx="140" cy="60" r="15" className="o3263-nd" /><text x="140" y="64" className="o3263-t" textAnchor="middle">2</text><circle cx="240" cy="60" r="15" className="o3263-nd" /><text x="240" y="64" className="o3263-t" textAnchor="middle">3</text><circle cx="340" cy="60" r="15" className="o3263-nd" /><text x="340" y="64" className="o3263-t" textAnchor="middle">4</text></g>
      </svg>
      <figcaption className="ov-cap">Read a linked list from head to tail into an array.</figcaption>
    </figure>
  )
}
