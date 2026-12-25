export default function OverviewVisual() {
  return (
    <figure className="o3242" aria-label="Return the sum of values next to a given cell in a grid">
      <style>{`
.o3242 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3242 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3242 .o3242-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3242 .o3242-c { fill: var(--surface2); stroke: var(--border); }
.o3242 .o3242-hot { fill: var(--primary); }
.o3242 .o3242-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3242 .o3242-g { fill: var(--primary); opacity: 0.25; animation: o3242pulse 2.4s ease-in-out infinite; }
.o3242 .o3242-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3242draw 3.2s ease-in-out infinite; }
.o3242 .o3242-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3242 .o3242-sq { fill: var(--surface2); stroke: var(--border); }
.o3242 .o3242-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3242in 4s ease-in-out infinite; }
.o3242 .o3242-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3242 .o3242-dot { fill: var(--primary); }
.o3242 .o3242-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3242grow 2.8s ease-in-out infinite alternate; }
.o3242 .o3242-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3242flip 2.4s steps(2, jump-none) infinite; }
.o3242 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3242pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3242draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3242in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3242grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3242flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3242 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Return the sum of values next to a given cell in a grid">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"0.25s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"0.50s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"0.25s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"0.50s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"0.75s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"0.50s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"0.75s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3242-g" style={{animationDelay:"1.00s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Sum the values adjacent to a chosen cell.</figcaption>
    </figure>
  )
}
