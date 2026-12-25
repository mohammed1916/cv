export default function OverviewVisual() {
  return (
    <figure className="o3257" aria-label="Three rooks on a larger board, maximising the sum">
      <style>{`
.o3257 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3257 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3257 .o3257-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3257 .o3257-c { fill: var(--surface2); stroke: var(--border); }
.o3257 .o3257-hot { fill: var(--primary); }
.o3257 .o3257-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3257 .o3257-g { fill: var(--primary); opacity: 0.25; animation: o3257pulse 2.4s ease-in-out infinite; }
.o3257 .o3257-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3257draw 3.2s ease-in-out infinite; }
.o3257 .o3257-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3257 .o3257-sq { fill: var(--surface2); stroke: var(--border); }
.o3257 .o3257-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3257in 4s ease-in-out infinite; }
.o3257 .o3257-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3257 .o3257-dot { fill: var(--primary); }
.o3257 .o3257-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3257grow 2.8s ease-in-out infinite alternate; }
.o3257 .o3257-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3257flip 2.4s steps(2, jump-none) infinite; }
.o3257 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3257pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3257draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3257in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3257grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3257flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3257k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3257 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Three rooks on a larger board, maximising the sum">
        <g transform="translate(10,60)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3257-box" /><text x="46.0" y="21" className="o3257-t" textAnchor="middle">rows</text><line x1="94" y1="17" x2="108" y2="17" className="o3257-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3257-box" /><text x="156.0" y="21" className="o3257-t" textAnchor="middle">columns</text><line x1="204" y1="17" x2="218" y2="17" className="o3257-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3257-box" /><text x="266.0" y="21" className="o3257-t" textAnchor="middle">best sum</text><circle cx="0" cy="17" r="6" className="o3257-dot" style={{animation:"o3257k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Place three rooks on a larger board for the best sum.</figcaption>
    </figure>
  )
}
