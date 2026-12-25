export default function OverviewVisual() {
  return (
    <figure className="o3246" aria-label="Rank teams by points, with a win worth three and a draw one">
      <style>{`
.o3246 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3246 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3246 .o3246-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3246 .o3246-c { fill: var(--surface2); stroke: var(--border); }
.o3246 .o3246-hot { fill: var(--primary); }
.o3246 .o3246-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3246 .o3246-g { fill: var(--primary); opacity: 0.25; animation: o3246pulse 2.4s ease-in-out infinite; }
.o3246 .o3246-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3246draw 3.2s ease-in-out infinite; }
.o3246 .o3246-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3246 .o3246-sq { fill: var(--surface2); stroke: var(--border); }
.o3246 .o3246-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3246in 4s ease-in-out infinite; }
.o3246 .o3246-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3246 .o3246-dot { fill: var(--primary); }
.o3246 .o3246-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3246grow 2.8s ease-in-out infinite alternate; }
.o3246 .o3246-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3246flip 2.4s steps(2, jump-none) infinite; }
.o3246 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3246pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3246draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3246in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3246grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3246flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3246 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Rank teams by points, with a win worth three and a draw one">
        <g transform="translate(80,20)"><rect x="0" y="9.0" width="34" height="81.0" rx="3" className="o3246-bar" style={{animationDelay:"0.0s"}} /><rect x="42" y="36.0" width="34" height="54.0" rx="3" className="o3246-bar" style={{animationDelay:"0.2s"}} /><rect x="84" y="36.0" width="34" height="54.0" rx="3" className="o3246-bar" style={{animationDelay:"0.4s"}} /><rect x="126" y="72.0" width="34" height="18.0" rx="3" className="o3246-bar" style={{animationDelay:"0.6s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Rank teams by points, sharing ties.</figcaption>
    </figure>
  )
}
