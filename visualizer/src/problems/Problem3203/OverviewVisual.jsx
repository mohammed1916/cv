export default function OverviewVisual() {
  return (
    <figure className="o3203" aria-label="Joining two trees with one new edge and measuring the diameter">
      <style>{`
.o3203 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3203 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3203 .o3203-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3203 .o3203-c { fill: var(--surface2); stroke: var(--border); }
.o3203 .o3203-hot { fill: var(--primary); }
.o3203 .o3203-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3203 .o3203-g { fill: var(--primary); opacity: 0.25; animation: o3203pulse 2.4s ease-in-out infinite; }
.o3203 .o3203-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3203draw 3.2s ease-in-out infinite; }
.o3203 .o3203-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3203 .o3203-sq { fill: var(--surface2); stroke: var(--border); }
.o3203 .o3203-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3203in 4s ease-in-out infinite; }
.o3203 .o3203-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3203 .o3203-dot { fill: var(--primary); }
.o3203 .o3203-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3203grow 2.8s ease-in-out infinite alternate; }
.o3203 .o3203-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3203flip 2.4s steps(2, jump-none) infinite; }
.o3203 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3203pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3203draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3203in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3203grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3203flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3203 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Joining two trees with one new edge and measuring the diameter">
        <g transform="translate(0,0)"><line x1="60" y1="40" x2="100" y2="100" pathLength="1" className="o3203-e" /><line x1="100" y1="100" x2="150" y2="40" pathLength="1" className="o3203-e" /><line x1="260" y1="40" x2="300" y2="100" pathLength="1" className="o3203-e" /><line x1="150" y1="40" x2="260" y2="40" pathLength="1" className="o3203-e" /><circle cx="60" cy="40" r="15" className="o3203-nd" /><text x="60" y="44" className="o3203-t" textAnchor="middle">a</text><circle cx="100" cy="100" r="15" className="o3203-nd" /><text x="100" y="104" className="o3203-t" textAnchor="middle">b</text><circle cx="150" cy="40" r="15" className="o3203-nd" /><text x="150" y="44" className="o3203-t" textAnchor="middle">c</text><circle cx="260" cy="40" r="15" className="o3203-nd" /><text x="260" y="44" className="o3203-t" textAnchor="middle">d</text><circle cx="300" cy="100" r="15" className="o3203-nd" /><text x="300" y="104" className="o3203-t" textAnchor="middle">e</text></g>
      </svg>
      <figcaption className="ov-cap">Join two trees with one edge to shrink the diameter.</figcaption>
    </figure>
  )
}
