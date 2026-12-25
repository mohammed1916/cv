export default function OverviewVisual() {
  return (
    <figure className="o3197" aria-label="Three rectangles with the smallest total area covering every 1">
      <style>{`
.o3197 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3197 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3197 .o3197-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3197 .o3197-c { fill: var(--surface2); stroke: var(--border); }
.o3197 .o3197-hot { fill: var(--primary); }
.o3197 .o3197-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3197 .o3197-g { fill: var(--primary); opacity: 0.25; animation: o3197pulse 2.4s ease-in-out infinite; }
.o3197 .o3197-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3197draw 3.2s ease-in-out infinite; }
.o3197 .o3197-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3197 .o3197-sq { fill: var(--surface2); stroke: var(--border); }
.o3197 .o3197-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3197in 4s ease-in-out infinite; }
.o3197 .o3197-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3197 .o3197-dot { fill: var(--primary); }
.o3197 .o3197-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3197grow 2.8s ease-in-out infinite alternate; }
.o3197 .o3197-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3197flip 2.4s steps(2, jump-none) infinite; }
.o3197 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3197pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3197draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3197in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3197grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3197flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3197 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Three rectangles with the smallest total area covering every 1">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.00s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.00s"}} /><rect x="78" y="0" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.00s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.35s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.35s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.35s"}} /><rect x="78" y="26" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.35s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.70s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.70s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.70s"}} /><rect x="78" y="52" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"0.70s"}} /><rect x="0" y="78" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"1.05s"}} /><rect x="26" y="78" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"1.05s"}} /><rect x="52" y="78" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"1.05s"}} /><rect x="78" y="78" width="22" height="22" rx="4" className="o3197-g" style={{animationDelay:"1.05s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Cover all ones with three rectangles of least total area.</figcaption>
    </figure>
  )
}
