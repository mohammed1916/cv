export default function OverviewVisual() {
  return (
    <figure className="o3235" aria-label="Can a path cross from corner to corner without touching circles?">
      <style>{`
.o3235 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3235 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3235 .o3235-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3235 .o3235-c { fill: var(--surface2); stroke: var(--border); }
.o3235 .o3235-hot { fill: var(--primary); }
.o3235 .o3235-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3235 .o3235-g { fill: var(--primary); opacity: 0.25; animation: o3235pulse 2.4s ease-in-out infinite; }
.o3235 .o3235-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3235draw 3.2s ease-in-out infinite; }
.o3235 .o3235-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3235 .o3235-sq { fill: var(--surface2); stroke: var(--border); }
.o3235 .o3235-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3235in 4s ease-in-out infinite; }
.o3235 .o3235-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3235 .o3235-dot { fill: var(--primary); }
.o3235 .o3235-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3235grow 2.8s ease-in-out infinite alternate; }
.o3235 .o3235-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3235flip 2.4s steps(2, jump-none) infinite; }
.o3235 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3235pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3235draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3235in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3235grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3235flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3235 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Can a path cross from corner to corner without touching circles?">
        <g transform="translate(0,0)"><line x1="40" y1="40" x2="200" y2="110" pathLength="1" className="o3235-e" /><line x1="200" y1="110" x2="380" y2="40" pathLength="1" className="o3235-e" /><circle cx="40" cy="40" r="15" className="o3235-nd" /><text x="40" y="44" className="o3235-t" textAnchor="middle">A</text><circle cx="200" cy="110" r="15" className="o3235-nd" /><text x="200" y="114" className="o3235-t" textAnchor="middle">B</text><circle cx="380" cy="40" r="15" className="o3235-nd" /><text x="380" y="44" className="o3235-t" textAnchor="middle">C</text></g>
      </svg>
      <figcaption className="ov-cap">Find a route between corners that avoids the circles.</figcaption>
    </figure>
  )
}
