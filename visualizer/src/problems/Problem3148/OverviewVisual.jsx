export default function OverviewVisual() {
  return (
    <figure className="o3148" aria-label="Path score is the last cell value minus the first cell value">
      <style>{`
.o3148 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3148 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3148 .o3148-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3148 .o3148-c { fill: var(--surface2); stroke: var(--border); }
.o3148 .o3148-hot { fill: var(--primary); }
.o3148 .o3148-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3148 .o3148-g { fill: var(--primary); opacity: 0.25; animation: o3148pulse 2.4s ease-in-out infinite; }
.o3148 .o3148-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3148draw 3.2s ease-in-out infinite; }
.o3148 .o3148-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3148 .o3148-sq { fill: var(--surface2); stroke: var(--border); }
.o3148 .o3148-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3148in 4s ease-in-out infinite; }
.o3148 .o3148-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3148 .o3148-dot { fill: var(--primary); }
.o3148 .o3148-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3148grow 2.8s ease-in-out infinite alternate; }
.o3148 .o3148-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3148flip 2.4s steps(2, jump-none) infinite; }
.o3148 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3148pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3148draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3148in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3148grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3148flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3148 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Path score is the last cell value minus the first cell value">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"0.25s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"0.50s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"0.25s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"0.50s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"0.75s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"0.50s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"0.75s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3148-g" style={{animationDelay:"1.00s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Find the path whose end value minus start value is largest.</figcaption>
    </figure>
  )
}
