export default function OverviewVisual() {
  return (
    <figure className="o3178" aria-label="The ball bounces between the first and last child in a line">
      <style>{`
.o3178 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3178 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3178 .o3178-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3178 .o3178-c { fill: var(--surface2); stroke: var(--border); }
.o3178 .o3178-hot { fill: var(--primary); }
.o3178 .o3178-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3178 .o3178-g { fill: var(--primary); opacity: 0.25; animation: o3178pulse 2.4s ease-in-out infinite; }
.o3178 .o3178-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3178draw 3.2s ease-in-out infinite; }
.o3178 .o3178-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3178 .o3178-sq { fill: var(--surface2); stroke: var(--border); }
.o3178 .o3178-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3178in 4s ease-in-out infinite; }
.o3178 .o3178-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3178 .o3178-dot { fill: var(--primary); }
.o3178 .o3178-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3178grow 2.8s ease-in-out infinite alternate; }
.o3178 .o3178-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3178flip 2.4s steps(2, jump-none) infinite; }
.o3178 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3178pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3178draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3178in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3178grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3178flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3178 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="The ball bounces between the first and last child in a line">
        <g transform="translate(0,0)"><line x1="30" y1="60" x2="110" y2="60" pathLength="1" className="o3178-e" /><line x1="110" y1="60" x2="190" y2="60" pathLength="1" className="o3178-e" /><line x1="190" y1="60" x2="270" y2="60" pathLength="1" className="o3178-e" /><line x1="270" y1="60" x2="350" y2="60" pathLength="1" className="o3178-e" /><circle cx="30" cy="60" r="15" className="o3178-nd" /><text x="30" y="64" className="o3178-t" textAnchor="middle">0</text><circle cx="110" cy="60" r="15" className="o3178-nd" /><text x="110" y="64" className="o3178-t" textAnchor="middle">1</text><circle cx="190" cy="60" r="15" className="o3178-nd" /><text x="190" y="64" className="o3178-t" textAnchor="middle">2</text><circle cx="270" cy="60" r="15" className="o3178-nd" /><text x="270" y="64" className="o3178-t" textAnchor="middle">3</text><circle cx="350" cy="60" r="15" className="o3178-nd" /><text x="350" y="64" className="o3178-t" textAnchor="middle">4</text></g>
      </svg>
      <figcaption className="ov-cap">Follow the ball as it bounces back and forth.</figcaption>
    </figure>
  )
}
