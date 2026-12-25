export default function OverviewVisual() {
  return (
    <figure className="o3133" aria-label="Smallest last value of a growing sequence that keeps the bits of x">
      <style>{`
.o3133 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3133 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3133 .o3133-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3133 .o3133-c { fill: var(--surface2); stroke: var(--border); }
.o3133 .o3133-hot { fill: var(--primary); }
.o3133 .o3133-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3133 .o3133-g { fill: var(--primary); opacity: 0.25; animation: o3133pulse 2.4s ease-in-out infinite; }
.o3133 .o3133-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3133draw 3.2s ease-in-out infinite; }
.o3133 .o3133-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3133 .o3133-sq { fill: var(--surface2); stroke: var(--border); }
.o3133 .o3133-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3133in 4s ease-in-out infinite; }
.o3133 .o3133-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3133 .o3133-dot { fill: var(--primary); }
.o3133 .o3133-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3133grow 2.8s ease-in-out infinite alternate; }
.o3133 .o3133-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3133flip 2.4s steps(2, jump-none) infinite; }
.o3133 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3133pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3133draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3133in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3133grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3133flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3133 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Smallest last value of a growing sequence that keeps the bits of x">
        <g transform="translate(150,50)"><text x="0" y="0" className="o3133-bit" textAnchor="middle" style={{animationDelay:"0.0s"}}>1</text><text x="22" y="0" className="o3133-bit" textAnchor="middle" style={{animationDelay:"0.4s"}}>0</text><text x="44" y="0" className="o3133-bit" textAnchor="middle" style={{animationDelay:"0.8s"}}>1</text><text x="66" y="0" className="o3133-bit" textAnchor="middle" style={{animationDelay:"1.2s"}}>1</text></g>
      </svg>
      <figcaption className="ov-cap">Keep the bits of x in every value and minimise the last one.</figcaption>
    </figure>
  )
}
