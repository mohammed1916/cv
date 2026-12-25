export default function OverviewVisual() {
  return (
    <figure className="o3217" aria-label="Remove list nodes whose value appears in a given array">
      <style>{`
.o3217 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3217 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3217 .o3217-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3217 .o3217-c { fill: var(--surface2); stroke: var(--border); }
.o3217 .o3217-hot { fill: var(--primary); }
.o3217 .o3217-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3217 .o3217-g { fill: var(--primary); opacity: 0.25; animation: o3217pulse 2.4s ease-in-out infinite; }
.o3217 .o3217-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3217draw 3.2s ease-in-out infinite; }
.o3217 .o3217-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3217 .o3217-sq { fill: var(--surface2); stroke: var(--border); }
.o3217 .o3217-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3217in 4s ease-in-out infinite; }
.o3217 .o3217-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3217 .o3217-dot { fill: var(--primary); }
.o3217 .o3217-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3217grow 2.8s ease-in-out infinite alternate; }
.o3217 .o3217-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3217flip 2.4s steps(2, jump-none) infinite; }
.o3217 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3217pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3217draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3217in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3217grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3217flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3217 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Remove list nodes whose value appears in a given array">
        <g transform="translate(0,0)"><line x1="40" y1="60" x2="120" y2="60" pathLength="1" className="o3217-e" /><line x1="120" y1="60" x2="200" y2="60" pathLength="1" className="o3217-e" /><line x1="200" y1="60" x2="280" y2="60" pathLength="1" className="o3217-e" /><circle cx="40" cy="60" r="15" className="o3217-nd" /><text x="40" y="64" className="o3217-t" textAnchor="middle">1</text><circle cx="120" cy="60" r="15" className="o3217-nd" /><text x="120" y="64" className="o3217-t" textAnchor="middle">2</text><circle cx="200" cy="60" r="15" className="o3217-nd" /><text x="200" y="64" className="o3217-t" textAnchor="middle">3</text><circle cx="280" cy="60" r="15" className="o3217-nd" /><text x="280" y="64" className="o3217-t" textAnchor="middle">4</text></g>
      </svg>
      <figcaption className="ov-cap">Drop list nodes whose values are listed.</figcaption>
    </figure>
  )
}
