export default function OverviewVisual() {
  return (
    <figure className="o3204" aria-label="Classify each user by the bits set in their permission value">
      <style>{`
.o3204 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3204 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3204 .o3204-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3204 .o3204-c { fill: var(--surface2); stroke: var(--border); }
.o3204 .o3204-hot { fill: var(--primary); }
.o3204 .o3204-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3204 .o3204-g { fill: var(--primary); opacity: 0.25; animation: o3204pulse 2.4s ease-in-out infinite; }
.o3204 .o3204-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3204draw 3.2s ease-in-out infinite; }
.o3204 .o3204-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3204 .o3204-sq { fill: var(--surface2); stroke: var(--border); }
.o3204 .o3204-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3204in 4s ease-in-out infinite; }
.o3204 .o3204-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3204 .o3204-dot { fill: var(--primary); }
.o3204 .o3204-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3204grow 2.8s ease-in-out infinite alternate; }
.o3204 .o3204-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3204flip 2.4s steps(2, jump-none) infinite; }
.o3204 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3204pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3204draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3204in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3204grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3204flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3204k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3204 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Classify each user by the bits set in their permission value">
        <g transform="translate(150,50)"><text x="0" y="0" className="o3204-bit" textAnchor="middle" style={{animationDelay:"0.0s"}}>1</text><text x="22" y="0" className="o3204-bit" textAnchor="middle" style={{animationDelay:"0.4s"}}>0</text><text x="44" y="0" className="o3204-bit" textAnchor="middle" style={{animationDelay:"0.8s"}}>1</text><text x="66" y="0" className="o3204-bit" textAnchor="middle" style={{animationDelay:"1.2s"}}>1</text></g>
        <g transform="translate(10,105)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3204-box" /><text x="46.0" y="21" className="o3204-t" textAnchor="middle">read</text><line x1="94" y1="17" x2="108" y2="17" className="o3204-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3204-box" /><text x="156.0" y="21" className="o3204-t" textAnchor="middle">write</text><line x1="204" y1="17" x2="218" y2="17" className="o3204-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3204-box" /><text x="266.0" y="21" className="o3204-t" textAnchor="middle">admin</text><circle cx="0" cy="17" r="6" className="o3204-dot" style={{animation:"o3204k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Read the bits of a permission value.</figcaption>
    </figure>
  )
}
