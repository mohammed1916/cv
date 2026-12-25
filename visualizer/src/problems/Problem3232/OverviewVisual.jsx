export default function OverviewVisual() {
  return (
    <figure className="o3232" aria-label="Digit game where Alice picks one category and Bob takes the other">
      <style>{`
.o3232 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3232 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3232 .o3232-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3232 .o3232-c { fill: var(--surface2); stroke: var(--border); }
.o3232 .o3232-hot { fill: var(--primary); }
.o3232 .o3232-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3232 .o3232-g { fill: var(--primary); opacity: 0.25; animation: o3232pulse 2.4s ease-in-out infinite; }
.o3232 .o3232-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3232draw 3.2s ease-in-out infinite; }
.o3232 .o3232-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3232 .o3232-sq { fill: var(--surface2); stroke: var(--border); }
.o3232 .o3232-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3232in 4s ease-in-out infinite; }
.o3232 .o3232-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3232 .o3232-dot { fill: var(--primary); }
.o3232 .o3232-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3232grow 2.8s ease-in-out infinite alternate; }
.o3232 .o3232-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3232flip 2.4s steps(2, jump-none) infinite; }
.o3232 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3232pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3232draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3232in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3232grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3232flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3232k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3232 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Digit game where Alice picks one category and Bob takes the other">
        <g transform="translate(10,60)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3232-box" /><text x="46.0" y="21" className="o3232-t" textAnchor="middle">pick category</text><line x1="94" y1="17" x2="108" y2="17" className="o3232-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3232-box" /><text x="156.0" y="21" className="o3232-t" textAnchor="middle">Bob takes rest</text><line x1="204" y1="17" x2="218" y2="17" className="o3232-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3232-box" /><text x="266.0" y="21" className="o3232-t" textAnchor="middle">compare</text><circle cx="0" cy="17" r="6" className="o3232-dot" style={{animation:"o3232k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Decide whether Alice can win the digit game.</figcaption>
    </figure>
  )
}
