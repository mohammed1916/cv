export default function OverviewVisual() {
  return (
    <figure className="o3182" aria-label="Students who earned an A in every required course of their major">
      <style>{`
.o3182 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3182 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3182 .o3182-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3182 .o3182-c { fill: var(--surface2); stroke: var(--border); }
.o3182 .o3182-hot { fill: var(--primary); }
.o3182 .o3182-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3182 .o3182-g { fill: var(--primary); opacity: 0.25; animation: o3182pulse 2.4s ease-in-out infinite; }
.o3182 .o3182-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3182draw 3.2s ease-in-out infinite; }
.o3182 .o3182-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3182 .o3182-sq { fill: var(--surface2); stroke: var(--border); }
.o3182 .o3182-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3182in 4s ease-in-out infinite; }
.o3182 .o3182-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3182 .o3182-dot { fill: var(--primary); }
.o3182 .o3182-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3182grow 2.8s ease-in-out infinite alternate; }
.o3182 .o3182-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3182flip 2.4s steps(2, jump-none) infinite; }
.o3182 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3182pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3182draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3182in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3182grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3182flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3182k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3182 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Students who earned an A in every required course of their major">
        <g transform="translate(10,60)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3182-box" /><text x="46.0" y="21" className="o3182-t" textAnchor="middle">students</text><line x1="94" y1="17" x2="108" y2="17" className="o3182-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3182-box" /><text x="156.0" y="21" className="o3182-t" textAnchor="middle">required courses</text><line x1="204" y1="17" x2="218" y2="17" className="o3182-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3182-box" /><text x="266.0" y="21" className="o3182-t" textAnchor="middle">all A</text><circle cx="0" cy="17" r="6" className="o3182-dot" style={{animation:"o3182k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Find students with an A in every required course.</figcaption>
    </figure>
  )
}
