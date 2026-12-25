export default function OverviewVisual() {
  return (
    <figure className="o3266" aria-label="Apply k smallest-value operations, then report the array modulo a bound">
      <style>{`
.o3266 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3266 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3266 .o3266-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3266 .o3266-c { fill: var(--surface2); stroke: var(--border); }
.o3266 .o3266-hot { fill: var(--primary); }
.o3266 .o3266-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3266 .o3266-g { fill: var(--primary); opacity: 0.25; animation: o3266pulse 2.4s ease-in-out infinite; }
.o3266 .o3266-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3266draw 3.2s ease-in-out infinite; }
.o3266 .o3266-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3266 .o3266-sq { fill: var(--surface2); stroke: var(--border); }
.o3266 .o3266-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3266in 4s ease-in-out infinite; }
.o3266 .o3266-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3266 .o3266-dot { fill: var(--primary); }
.o3266 .o3266-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3266grow 2.8s ease-in-out infinite alternate; }
.o3266 .o3266-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3266flip 2.4s steps(2, jump-none) infinite; }
.o3266 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3266pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3266draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3266in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3266grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3266flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3266k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3266 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Apply k smallest-value operations, then report the array modulo a bound">
        <g transform="translate(10,60)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3266-box" /><text x="46.0" y="21" className="o3266-t" textAnchor="middle">smallest</text><line x1="94" y1="17" x2="108" y2="17" className="o3266-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3266-box" /><text x="156.0" y="21" className="o3266-t" textAnchor="middle">multiply</text><line x1="204" y1="17" x2="218" y2="17" className="o3266-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3266-box" /><text x="266.0" y="21" className="o3266-t" textAnchor="middle">modulo</text><circle cx="0" cy="17" r="6" className="o3266-dot" style={{animation:"o3266k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Multiply the smallest value, then reduce modulo the bound.</figcaption>
    </figure>
  )
}
