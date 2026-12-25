export default function OverviewVisual() {
  return (
    <figure className="o3236" aria-label="Count everyone who reports to each employee, directly or indirectly">
      <style>{`
.o3236 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3236 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3236 .o3236-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3236 .o3236-c { fill: var(--surface2); stroke: var(--border); }
.o3236 .o3236-hot { fill: var(--primary); }
.o3236 .o3236-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3236 .o3236-g { fill: var(--primary); opacity: 0.25; animation: o3236pulse 2.4s ease-in-out infinite; }
.o3236 .o3236-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3236draw 3.2s ease-in-out infinite; }
.o3236 .o3236-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3236 .o3236-sq { fill: var(--surface2); stroke: var(--border); }
.o3236 .o3236-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3236in 4s ease-in-out infinite; }
.o3236 .o3236-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3236 .o3236-dot { fill: var(--primary); }
.o3236 .o3236-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3236grow 2.8s ease-in-out infinite alternate; }
.o3236 .o3236-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3236flip 2.4s steps(2, jump-none) infinite; }
.o3236 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3236pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3236draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3236in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3236grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3236flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3236 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Count everyone who reports to each employee, directly or indirectly">
        <g transform="translate(0,0)"><line x1="200" y1="30" x2="120" y2="90" pathLength="1" className="o3236-e" /><line x1="200" y1="30" x2="280" y2="90" pathLength="1" className="o3236-e" /><line x1="120" y1="90" x2="80" y2="140" pathLength="1" className="o3236-e" /><circle cx="200" cy="30" r="15" className="o3236-nd" /><text x="200" y="34" className="o3236-t" textAnchor="middle">M</text><circle cx="120" cy="90" r="15" className="o3236-nd" /><text x="120" y="94" className="o3236-t" textAnchor="middle">A</text><circle cx="280" cy="90" r="15" className="o3236-nd" /><text x="280" y="94" className="o3236-t" textAnchor="middle">B</text><circle cx="80" cy="140" r="15" className="o3236-nd" /><text x="80" y="144" className="o3236-t" textAnchor="middle">C</text></g>
      </svg>
      <figcaption className="ov-cap">Count the reports under each manager.</figcaption>
    </figure>
  )
}
