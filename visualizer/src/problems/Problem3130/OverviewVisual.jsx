export default function OverviewVisual() {
  return (
    <figure className="o3130" aria-label="The same run-limit count, reported modulo a bound">
      <style>{`
.o3130 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3130 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3130 .o3130-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3130 .o3130-c { fill: var(--surface2); stroke: var(--border); }
.o3130 .o3130-hot { fill: var(--primary); }
.o3130 .o3130-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3130 .o3130-g { fill: var(--primary); opacity: 0.25; animation: o3130pulse 2.4s ease-in-out infinite; }
.o3130 .o3130-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3130draw 3.2s ease-in-out infinite; }
.o3130 .o3130-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3130 .o3130-sq { fill: var(--surface2); stroke: var(--border); }
.o3130 .o3130-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3130in 4s ease-in-out infinite; }
.o3130 .o3130-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3130 .o3130-dot { fill: var(--primary); }
.o3130 .o3130-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3130grow 2.8s ease-in-out infinite alternate; }
.o3130 .o3130-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3130flip 2.4s steps(2, jump-none) infinite; }
.o3130 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3130pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3130draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3130in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3130grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3130flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3130k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3130 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="The same run-limit count, reported modulo a bound">
        <g transform="translate(10,60)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3130-box" /><text x="46.0" y="21" className="o3130-t" textAnchor="middle">count runs</text><line x1="94" y1="17" x2="108" y2="17" className="o3130-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3130-box" /><text x="156.0" y="21" className="o3130-t" textAnchor="middle">take modulo</text><line x1="204" y1="17" x2="218" y2="17" className="o3130-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3130-box" /><text x="266.0" y="21" className="o3130-t" textAnchor="middle">result</text><circle cx="0" cy="17" r="6" className="o3130-dot" style={{animation:"o3130k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Count the same arrays, then take the result modulo the bound.</figcaption>
    </figure>
  )
}
