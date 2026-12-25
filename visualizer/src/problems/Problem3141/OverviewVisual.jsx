export default function OverviewVisual() {
  return (
    <figure className="o3141" aria-label="For each number, find the largest bit difference with any other number">
      <style>{`
.o3141 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3141 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3141 .o3141-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3141 .o3141-c { fill: var(--surface2); stroke: var(--border); }
.o3141 .o3141-hot { fill: var(--primary); }
.o3141 .o3141-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3141 .o3141-g { fill: var(--primary); opacity: 0.25; animation: o3141pulse 2.4s ease-in-out infinite; }
.o3141 .o3141-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3141draw 3.2s ease-in-out infinite; }
.o3141 .o3141-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3141 .o3141-sq { fill: var(--surface2); stroke: var(--border); }
.o3141 .o3141-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3141in 4s ease-in-out infinite; }
.o3141 .o3141-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3141 .o3141-dot { fill: var(--primary); }
.o3141 .o3141-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3141grow 2.8s ease-in-out infinite alternate; }
.o3141 .o3141-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3141flip 2.4s steps(2, jump-none) infinite; }
.o3141 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3141pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3141draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3141in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3141grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3141flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3141 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="For each number, find the largest bit difference with any other number">
        <g transform="translate(130,30)"><text x="0" y="0" className="o3141-bit" textAnchor="middle" style={{animationDelay:"0.0s"}}>0</text><text x="22" y="0" className="o3141-bit" textAnchor="middle" style={{animationDelay:"0.4s"}}>1</text><text x="44" y="0" className="o3141-bit" textAnchor="middle" style={{animationDelay:"0.8s"}}>1</text><text x="66" y="0" className="o3141-bit" textAnchor="middle" style={{animationDelay:"1.2s"}}>0</text></g>
        <g transform="translate(130,100)"><text x="0" y="0" className="o3141-bit" textAnchor="middle" style={{animationDelay:"0.0s"}}>1</text><text x="22" y="0" className="o3141-bit" textAnchor="middle" style={{animationDelay:"0.4s"}}>0</text><text x="44" y="0" className="o3141-bit" textAnchor="middle" style={{animationDelay:"0.8s"}}>0</text><text x="66" y="0" className="o3141-bit" textAnchor="middle" style={{animationDelay:"1.2s"}}>1</text></g>
      </svg>
      <figcaption className="ov-cap">Compare binary digits and find the largest difference.</figcaption>
    </figure>
  )
}
