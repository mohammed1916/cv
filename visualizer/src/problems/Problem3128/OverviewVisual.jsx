export default function OverviewVisual() {
  return (
    <figure className="o3128" aria-label="Right triangles where the right angle sits on a 1">
      <style>{`
.o3128 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3128 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3128 .o3128-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3128 .o3128-c { fill: var(--surface2); stroke: var(--border); }
.o3128 .o3128-hot { fill: var(--primary); }
.o3128 .o3128-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3128 .o3128-g { fill: var(--primary); opacity: 0.25; animation: o3128pulse 2.4s ease-in-out infinite; }
.o3128 .o3128-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3128draw 3.2s ease-in-out infinite; }
.o3128 .o3128-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3128 .o3128-sq { fill: var(--surface2); stroke: var(--border); }
.o3128 .o3128-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3128in 4s ease-in-out infinite; }
.o3128 .o3128-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3128 .o3128-dot { fill: var(--primary); }
.o3128 .o3128-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3128grow 2.8s ease-in-out infinite alternate; }
.o3128 .o3128-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3128flip 2.4s steps(2, jump-none) infinite; }
.o3128 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3128pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3128draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3128in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3128grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3128flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3128 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Right triangles where the right angle sits on a 1">
        <g transform="translate(120,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.25s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.50s"}} /><rect x="78" y="0" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.75s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.25s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.50s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.75s"}} /><rect x="78" y="26" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"1.00s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.50s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"0.75s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"1.00s"}} /><rect x="78" y="52" width="22" height="22" rx="4" className="o3128-g" style={{animationDelay:"1.25s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Count right triangles with the right angle on a 1.</figcaption>
    </figure>
  )
}
