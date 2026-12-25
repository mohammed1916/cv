export default function OverviewVisual() {
  return (
    <figure className="o3091" aria-label="Duplicate values until the sum reaches the target with the fewest steps">
      <style>{`
.o3091 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3091 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3091 .o3091-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3091 .o3091-c { fill: var(--surface2); stroke: var(--border); }
.o3091 .o3091-hot { fill: var(--primary); }
.o3091 .o3091-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3091 .o3091-g { fill: var(--primary); opacity: 0.25; animation: o3091pulse 2.4s ease-in-out infinite; }
.o3091 .o3091-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3091draw 3.2s ease-in-out infinite; }
.o3091 .o3091-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3091 .o3091-sq { fill: var(--surface2); stroke: var(--border); }
.o3091 .o3091-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3091in 4s ease-in-out infinite; }
.o3091 .o3091-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3091 .o3091-dot { fill: var(--primary); }
.o3091 .o3091-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3091grow 2.8s ease-in-out infinite alternate; }
.o3091 .o3091-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3091flip 2.4s steps(2, jump-none) infinite; }
.o3091 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3091pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3091draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3091in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3091grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3091flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3091k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3091 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Duplicate values until the sum reaches the target with the fewest steps">
        <g transform="translate(10,60)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3091-box" /><text x="46.0" y="21" className="o3091-t" textAnchor="middle">duplicate</text><line x1="94" y1="17" x2="108" y2="17" className="o3091-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3091-box" /><text x="156.0" y="21" className="o3091-t" textAnchor="middle">sum grows</text><line x1="204" y1="17" x2="218" y2="17" className="o3091-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3091-box" /><text x="266.0" y="21" className="o3091-t" textAnchor="middle">stop at target</text><circle cx="0" cy="17" r="6" className="o3091-dot" style={{animation:"o3091k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Duplicate values until the sum reaches the target.</figcaption>
    </figure>
  )
}
