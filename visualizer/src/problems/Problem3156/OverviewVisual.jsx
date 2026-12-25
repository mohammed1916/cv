export default function OverviewVisual() {
  return (
    <figure className="o3156" aria-label="Merged working hours and the peak number of overlapping tasks">
      <style>{`
.o3156 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3156 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3156 .o3156-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3156 .o3156-c { fill: var(--surface2); stroke: var(--border); }
.o3156 .o3156-hot { fill: var(--primary); }
.o3156 .o3156-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3156 .o3156-g { fill: var(--primary); opacity: 0.25; animation: o3156pulse 2.4s ease-in-out infinite; }
.o3156 .o3156-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3156draw 3.2s ease-in-out infinite; }
.o3156 .o3156-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3156 .o3156-sq { fill: var(--surface2); stroke: var(--border); }
.o3156 .o3156-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3156in 4s ease-in-out infinite; }
.o3156 .o3156-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3156 .o3156-dot { fill: var(--primary); }
.o3156 .o3156-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3156grow 2.8s ease-in-out infinite alternate; }
.o3156 .o3156-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3156flip 2.4s steps(2, jump-none) infinite; }
.o3156 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3156pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3156draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3156in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3156grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3156flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3156 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Merged working hours and the peak number of overlapping tasks">
        <g transform="translate(60,20)"><rect x="0" y="54.0" width="34" height="36.0" rx="3" className="o3156-bar" style={{animationDelay:"0.0s"}} /><rect x="42" y="18.0" width="34" height="72.0" rx="3" className="o3156-bar" style={{animationDelay:"0.2s"}} /><rect x="84" y="36.0" width="34" height="54.0" rx="3" className="o3156-bar" style={{animationDelay:"0.4s"}} /><rect x="126" y="9.0" width="34" height="81.0" rx="3" className="o3156-bar" style={{animationDelay:"0.6s"}} /><rect x="168" y="63.0" width="34" height="27.0" rx="3" className="o3156-bar" style={{animationDelay:"0.8s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Merge the hours and find the peak overlap.</figcaption>
    </figure>
  )
}
