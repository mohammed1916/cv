export default function OverviewVisual() {
  return (
    <figure className="o3142" aria-label="Each cell matches the cell below, and differs from the cell on its right">
      <style>{`
.o3142 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3142 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3142 .o3142-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3142 .o3142-c { fill: var(--surface2); stroke: var(--border); }
.o3142 .o3142-hot { fill: var(--primary); }
.o3142 .o3142-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3142 .o3142-g { fill: var(--primary); opacity: 0.25; animation: o3142pulse 2.4s ease-in-out infinite; }
.o3142 .o3142-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3142draw 3.2s ease-in-out infinite; }
.o3142 .o3142-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3142 .o3142-sq { fill: var(--surface2); stroke: var(--border); }
.o3142 .o3142-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3142in 4s ease-in-out infinite; }
.o3142 .o3142-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3142 .o3142-dot { fill: var(--primary); }
.o3142 .o3142-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3142grow 2.8s ease-in-out infinite alternate; }
.o3142 .o3142-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3142flip 2.4s steps(2, jump-none) infinite; }
.o3142 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3142pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3142draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3142in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3142grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3142flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3142 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Each cell matches the cell below, and differs from the cell on its right">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.00s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.00s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.35s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.35s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.35s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.70s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.70s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3142-g" style={{animationDelay:"0.70s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Check that each cell equals the one below and differs from the one to its right.</figcaption>
    </figure>
  )
}
