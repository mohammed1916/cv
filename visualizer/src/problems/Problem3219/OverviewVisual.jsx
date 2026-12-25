export default function OverviewVisual() {
  return (
    <figure className="o3219" aria-label="Larger cake cuts, paying each cut times the pieces it crosses">
      <style>{`
.o3219 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3219 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3219 .o3219-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3219 .o3219-c { fill: var(--surface2); stroke: var(--border); }
.o3219 .o3219-hot { fill: var(--primary); }
.o3219 .o3219-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3219 .o3219-g { fill: var(--primary); opacity: 0.25; animation: o3219pulse 2.4s ease-in-out infinite; }
.o3219 .o3219-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3219draw 3.2s ease-in-out infinite; }
.o3219 .o3219-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3219 .o3219-sq { fill: var(--surface2); stroke: var(--border); }
.o3219 .o3219-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3219in 4s ease-in-out infinite; }
.o3219 .o3219-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3219 .o3219-dot { fill: var(--primary); }
.o3219 .o3219-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3219grow 2.8s ease-in-out infinite alternate; }
.o3219 .o3219-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3219flip 2.4s steps(2, jump-none) infinite; }
.o3219 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3219pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3219draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3219in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3219grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3219flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3219k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3219 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Larger cake cuts, paying each cut times the pieces it crosses">
        <g transform="translate(10,60)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3219-box" /><text x="46.0" y="21" className="o3219-t" textAnchor="middle">horizontal</text><line x1="94" y1="17" x2="108" y2="17" className="o3219-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3219-box" /><text x="156.0" y="21" className="o3219-t" textAnchor="middle">vertical</text><line x1="204" y1="17" x2="218" y2="17" className="o3219-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3219-box" /><text x="266.0" y="21" className="o3219-t" textAnchor="middle">pieces x cost</text><circle cx="0" cy="17" r="6" className="o3219-dot" style={{animation:"o3219k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Plan the cheapest order of cake cuts.</figcaption>
    </figure>
  )
}
