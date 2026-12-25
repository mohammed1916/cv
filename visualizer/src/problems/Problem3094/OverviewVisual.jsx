export default function OverviewVisual() {
  return (
    <figure className="o3094" aria-label="Oracle answers reveal the bits of a hidden number one by one">
      <style>{`
.o3094 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3094 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3094 .o3094-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3094 .o3094-c { fill: var(--surface2); stroke: var(--border); }
.o3094 .o3094-hot { fill: var(--primary); }
.o3094 .o3094-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3094 .o3094-g { fill: var(--primary); opacity: 0.25; animation: o3094pulse 2.4s ease-in-out infinite; }
.o3094 .o3094-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3094draw 3.2s ease-in-out infinite; }
.o3094 .o3094-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3094 .o3094-sq { fill: var(--surface2); stroke: var(--border); }
.o3094 .o3094-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3094in 4s ease-in-out infinite; }
.o3094 .o3094-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3094 .o3094-dot { fill: var(--primary); }
.o3094 .o3094-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3094grow 2.8s ease-in-out infinite alternate; }
.o3094 .o3094-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3094flip 2.4s steps(2, jump-none) infinite; }
.o3094 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3094pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3094draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3094in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3094grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3094flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3094k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3094 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Oracle answers reveal the bits of a hidden number one by one">
        <g transform="translate(150,50)"><text x="0" y="0" className="o3094-bit" textAnchor="middle" style={{animationDelay:"0.0s"}}>0</text><text x="22" y="0" className="o3094-bit" textAnchor="middle" style={{animationDelay:"0.4s"}}>1</text><text x="44" y="0" className="o3094-bit" textAnchor="middle" style={{animationDelay:"0.8s"}}>1</text><text x="66" y="0" className="o3094-bit" textAnchor="middle" style={{animationDelay:"1.2s"}}>0</text></g>
        <g transform="translate(10,100)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3094-box" /><text x="46.0" y="21" className="o3094-t" textAnchor="middle">ask oracle</text><line x1="94" y1="17" x2="108" y2="17" className="o3094-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3094-box" /><text x="156.0" y="21" className="o3094-t" textAnchor="middle">learn bits</text><line x1="204" y1="17" x2="218" y2="17" className="o3094-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3094-box" /><text x="266.0" y="21" className="o3094-t" textAnchor="middle">repeat</text><circle cx="0" cy="17" r="6" className="o3094-dot" style={{animation:"o3094k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Each oracle answer reveals bits of the hidden value.</figcaption>
    </figure>
  )
}
