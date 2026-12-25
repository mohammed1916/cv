export default function OverviewVisual() {
  return (
    <figure className="o3218" aria-label="Cake cuts where each cost is multiplied by the pieces it crosses">
      <style>{`
.o3218 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3218 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3218 .o3218-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3218 .o3218-c { fill: var(--surface2); stroke: var(--border); }
.o3218 .o3218-hot { fill: var(--primary); }
.o3218 .o3218-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3218 .o3218-g { fill: var(--primary); opacity: 0.25; animation: o3218pulse 2.4s ease-in-out infinite; }
.o3218 .o3218-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3218draw 3.2s ease-in-out infinite; }
.o3218 .o3218-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3218 .o3218-sq { fill: var(--surface2); stroke: var(--border); }
.o3218 .o3218-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3218in 4s ease-in-out infinite; }
.o3218 .o3218-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3218 .o3218-dot { fill: var(--primary); }
.o3218 .o3218-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3218grow 2.8s ease-in-out infinite alternate; }
.o3218 .o3218-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3218flip 2.4s steps(2, jump-none) infinite; }
.o3218 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3218pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3218draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3218in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3218grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3218flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3218 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Cake cuts where each cost is multiplied by the pieces it crosses">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.00s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.00s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.35s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.35s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.35s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.70s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.70s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3218-g" style={{animationDelay:"0.70s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Cut a cake, paying each cut times the pieces it crosses.</figcaption>
    </figure>
  )
}
