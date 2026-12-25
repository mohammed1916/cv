export default function OverviewVisual() {
  return (
    <figure className="o3225" aria-label="Choose column heights to maximise the white cell score">
      <style>{`
.o3225 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3225 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3225 .o3225-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3225 .o3225-c { fill: var(--surface2); stroke: var(--border); }
.o3225 .o3225-hot { fill: var(--primary); }
.o3225 .o3225-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3225 .o3225-g { fill: var(--primary); opacity: 0.25; animation: o3225pulse 2.4s ease-in-out infinite; }
.o3225 .o3225-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3225draw 3.2s ease-in-out infinite; }
.o3225 .o3225-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3225 .o3225-sq { fill: var(--surface2); stroke: var(--border); }
.o3225 .o3225-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3225in 4s ease-in-out infinite; }
.o3225 .o3225-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3225 .o3225-dot { fill: var(--primary); }
.o3225 .o3225-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3225grow 2.8s ease-in-out infinite alternate; }
.o3225 .o3225-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3225flip 2.4s steps(2, jump-none) infinite; }
.o3225 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3225pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3225draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3225in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3225grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3225flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3225 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Choose column heights to maximise the white cell score">
        <g transform="translate(130,20)"><rect x="0" y="54.0" width="34" height="36.0" rx="3" className="o3225-bar" style={{animationDelay:"0.0s"}} /><rect x="42" y="18.0" width="34" height="72.0" rx="3" className="o3225-bar" style={{animationDelay:"0.2s"}} /><rect x="84" y="36.0" width="34" height="54.0" rx="3" className="o3225-bar" style={{animationDelay:"0.4s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Choose column heights for the best white-cell score.</figcaption>
    </figure>
  )
}
