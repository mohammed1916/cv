export default function OverviewVisual() {
  return (
    <figure className="o3195" aria-label="Smallest rectangle that covers every 1 in a binary grid">
      <style>{`
.o3195 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3195 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3195 .o3195-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3195 .o3195-c { fill: var(--surface2); stroke: var(--border); }
.o3195 .o3195-hot { fill: var(--primary); }
.o3195 .o3195-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3195 .o3195-g { fill: var(--primary); opacity: 0.25; animation: o3195pulse 2.4s ease-in-out infinite; }
.o3195 .o3195-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3195draw 3.2s ease-in-out infinite; }
.o3195 .o3195-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3195 .o3195-sq { fill: var(--surface2); stroke: var(--border); }
.o3195 .o3195-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3195in 4s ease-in-out infinite; }
.o3195 .o3195-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3195 .o3195-dot { fill: var(--primary); }
.o3195 .o3195-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3195grow 2.8s ease-in-out infinite alternate; }
.o3195 .o3195-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3195flip 2.4s steps(2, jump-none) infinite; }
.o3195 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3195pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3195draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3195in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3195grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3195flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3195 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Smallest rectangle that covers every 1 in a binary grid">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.25s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.50s"}} /><rect x="78" y="0" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.75s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.25s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.50s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.75s"}} /><rect x="78" y="26" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"1.00s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.50s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.75s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"1.00s"}} /><rect x="78" y="52" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"1.25s"}} /><rect x="0" y="78" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"0.75s"}} /><rect x="26" y="78" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"1.00s"}} /><rect x="52" y="78" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"1.25s"}} /><rect x="78" y="78" width="22" height="22" rx="4" className="o3195-g" style={{animationDelay:"1.50s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Find the smallest rectangle covering all ones.</figcaption>
    </figure>
  )
}
