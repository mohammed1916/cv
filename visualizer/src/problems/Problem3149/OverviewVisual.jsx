export default function OverviewVisual() {
  return (
    <figure className="o3149" aria-label="Follow a cyclic permutation of indices with the least total cost">
      <style>{`
.o3149 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3149 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3149 .o3149-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3149 .o3149-c { fill: var(--surface2); stroke: var(--border); }
.o3149 .o3149-hot { fill: var(--primary); }
.o3149 .o3149-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3149 .o3149-g { fill: var(--primary); opacity: 0.25; animation: o3149pulse 2.4s ease-in-out infinite; }
.o3149 .o3149-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3149draw 3.2s ease-in-out infinite; }
.o3149 .o3149-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3149 .o3149-sq { fill: var(--surface2); stroke: var(--border); }
.o3149 .o3149-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3149in 4s ease-in-out infinite; }
.o3149 .o3149-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3149 .o3149-dot { fill: var(--primary); }
.o3149 .o3149-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3149grow 2.8s ease-in-out infinite alternate; }
.o3149 .o3149-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3149flip 2.4s steps(2, jump-none) infinite; }
.o3149 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3149pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3149draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3149in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3149grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3149flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3149 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Follow a cyclic permutation of indices with the least total cost">
        <g transform="translate(30,0)"><line x1="200" y1="20" x2="280" y2="100" pathLength="1" className="o3149-e" /><line x1="280" y1="100" x2="120" y2="100" pathLength="1" className="o3149-e" /><line x1="120" y1="100" x2="200" y2="20" pathLength="1" className="o3149-e" /><circle cx="200" cy="20" r="15" className="o3149-nd" /><text x="200" y="24" className="o3149-t" textAnchor="middle">0</text><circle cx="280" cy="100" r="15" className="o3149-nd" /><text x="280" y="104" className="o3149-t" textAnchor="middle">1</text><circle cx="120" cy="100" r="15" className="o3149-nd" /><text x="120" y="104" className="o3149-t" textAnchor="middle">2</text></g>
      </svg>
      <figcaption className="ov-cap">Follow a cycle of indices and pay the least total cost.</figcaption>
    </figure>
  )
}
