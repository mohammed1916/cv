export default function OverviewVisual() {
  return (
    <figure className="o3096" aria-label="Running points rise and fall by one per level, and the first lead is found">
      <style>{`
.o3096 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3096 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3096 .o3096-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3096 .o3096-c { fill: var(--surface2); stroke: var(--border); }
.o3096 .o3096-hot { fill: var(--primary); }
.o3096 .o3096-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3096 .o3096-g { fill: var(--primary); opacity: 0.25; animation: o3096pulse 2.4s ease-in-out infinite; }
.o3096 .o3096-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3096draw 3.2s ease-in-out infinite; }
.o3096 .o3096-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3096 .o3096-sq { fill: var(--surface2); stroke: var(--border); }
.o3096 .o3096-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3096in 4s ease-in-out infinite; }
.o3096 .o3096-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3096 .o3096-dot { fill: var(--primary); }
.o3096 .o3096-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3096grow 2.8s ease-in-out infinite alternate; }
.o3096 .o3096-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3096flip 2.4s steps(2, jump-none) infinite; }
.o3096 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3096pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3096draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3096in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3096grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3096flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3096 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Running points rise and fall by one per level, and the first lead is found">
        <g transform="translate(60,20)"><rect x="0" y="63.0" width="34" height="27.0" rx="3" className="o3096-bar" style={{animationDelay:"0.0s"}} /><rect x="42" y="45.0" width="34" height="45.0" rx="3" className="o3096-bar" style={{animationDelay:"0.2s"}} /><rect x="84" y="18.0" width="34" height="72.0" rx="3" className="o3096-bar" style={{animationDelay:"0.4s"}} /><rect x="126" y="36.0" width="34" height="54.0" rx="3" className="o3096-bar" style={{animationDelay:"0.6s"}} /><rect x="168" y="9.0" width="34" height="81.0" rx="3" className="o3096-bar" style={{animationDelay:"0.8s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Track the running points and find the first lead.</figcaption>
    </figure>
  )
}
