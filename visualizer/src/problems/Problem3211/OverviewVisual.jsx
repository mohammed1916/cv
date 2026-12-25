export default function OverviewVisual() {
  return (
    <figure className="o3211" aria-label="Binary strings of a length with no two adjacent zeros, in sorted order">
      <style>{`
.o3211 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3211 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3211 .o3211-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3211 .o3211-c { fill: var(--surface2); stroke: var(--border); }
.o3211 .o3211-hot { fill: var(--primary); }
.o3211 .o3211-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3211 .o3211-g { fill: var(--primary); opacity: 0.25; animation: o3211pulse 2.4s ease-in-out infinite; }
.o3211 .o3211-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3211draw 3.2s ease-in-out infinite; }
.o3211 .o3211-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3211 .o3211-sq { fill: var(--surface2); stroke: var(--border); }
.o3211 .o3211-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3211in 4s ease-in-out infinite; }
.o3211 .o3211-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3211 .o3211-dot { fill: var(--primary); }
.o3211 .o3211-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3211grow 2.8s ease-in-out infinite alternate; }
.o3211 .o3211-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3211flip 2.4s steps(2, jump-none) infinite; }
.o3211 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3211pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3211draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3211in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3211grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3211flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3211 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Binary strings of a length with no two adjacent zeros, in sorted order">
        <g transform="translate(150,50)"><text x="0" y="0" className="o3211-bit" textAnchor="middle" style={{animationDelay:"0.0s"}}>1</text><text x="22" y="0" className="o3211-bit" textAnchor="middle" style={{animationDelay:"0.4s"}}>0</text><text x="44" y="0" className="o3211-bit" textAnchor="middle" style={{animationDelay:"0.8s"}}>1</text><text x="66" y="0" className="o3211-bit" textAnchor="middle" style={{animationDelay:"1.2s"}}>0</text></g>
      </svg>
      <figcaption className="ov-cap">Build sorted strings that never have two zeros in a row.</figcaption>
    </figure>
  )
}
