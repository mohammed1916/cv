export default function OverviewVisual() {
  return (
    <figure className="o3268" aria-label="Minutes where at least two overlapping shifts meet the rules">
      <style>{`
.o3268 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3268 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3268 .o3268-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3268 .o3268-c { fill: var(--surface2); stroke: var(--border); }
.o3268 .o3268-hot { fill: var(--primary); }
.o3268 .o3268-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3268 .o3268-g { fill: var(--primary); opacity: 0.25; animation: o3268pulse 2.4s ease-in-out infinite; }
.o3268 .o3268-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3268draw 3.2s ease-in-out infinite; }
.o3268 .o3268-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3268 .o3268-sq { fill: var(--surface2); stroke: var(--border); }
.o3268 .o3268-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3268in 4s ease-in-out infinite; }
.o3268 .o3268-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3268 .o3268-dot { fill: var(--primary); }
.o3268 .o3268-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3268grow 2.8s ease-in-out infinite alternate; }
.o3268 .o3268-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3268flip 2.4s steps(2, jump-none) infinite; }
.o3268 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3268pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3268draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3268in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3268grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3268flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3268 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Minutes where at least two overlapping shifts meet the rules">
        <g transform="translate(80,20)"><rect x="0" y="72.0" width="34" height="18.0" rx="3" className="o3268-bar" style={{animationDelay:"0.0s"}} /><rect x="42" y="9.0" width="34" height="81.0" rx="3" className="o3268-bar" style={{animationDelay:"0.2s"}} /><rect x="84" y="36.0" width="34" height="54.0" rx="3" className="o3268-bar" style={{animationDelay:"0.4s"}} /><rect x="126" y="18.0" width="34" height="72.0" rx="3" className="o3268-bar" style={{animationDelay:"0.6s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Count minutes with at least two qualifying shifts.</figcaption>
    </figure>
  )
}
