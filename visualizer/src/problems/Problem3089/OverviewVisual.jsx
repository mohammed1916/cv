export default function OverviewVisual() {
  return (
    <figure className="o3089" aria-label="A seven-day window over posts must hold at least half of the month">
      <style>{`
.o3089 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3089 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3089 .o3089-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3089 .o3089-c { fill: var(--surface2); stroke: var(--border); }
.o3089 .o3089-hot { fill: var(--primary); }
.o3089 .o3089-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3089 .o3089-g { fill: var(--primary); opacity: 0.25; animation: o3089pulse 2.4s ease-in-out infinite; }
.o3089 .o3089-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3089draw 3.2s ease-in-out infinite; }
.o3089 .o3089-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3089 .o3089-sq { fill: var(--surface2); stroke: var(--border); }
.o3089 .o3089-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3089in 4s ease-in-out infinite; }
.o3089 .o3089-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3089 .o3089-dot { fill: var(--primary); }
.o3089 .o3089-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3089grow 2.8s ease-in-out infinite alternate; }
.o3089 .o3089-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3089flip 2.4s steps(2, jump-none) infinite; }
.o3089 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3089pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3089draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3089in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3089grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3089flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3089 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="A seven-day window over posts must hold at least half of the month">
        <g transform="translate(30,20)"><rect x="0" y="72.0" width="28" height="18.0" rx="3" className="o3089-bar" style={{animationDelay:"0.0s"}} /><rect x="36" y="45.0" width="28" height="45.0" rx="3" className="o3089-bar" style={{animationDelay:"0.2s"}} /><rect x="72" y="9.0" width="28" height="81.0" rx="3" className="o3089-bar" style={{animationDelay:"0.4s"}} /><rect x="108" y="54.0" width="28" height="36.0" rx="3" className="o3089-bar" style={{animationDelay:"0.6s"}} /><rect x="144" y="63.0" width="28" height="27.0" rx="3" className="o3089-bar" style={{animationDelay:"0.8s"}} /><rect x="180" y="18.0" width="28" height="72.0" rx="3" className="o3089-bar" style={{animationDelay:"1.0s"}} /><rect x="216" y="36.0" width="28" height="54.0" rx="3" className="o3089-bar" style={{animationDelay:"1.2s"}} /><rect x="252" y="72.0" width="28" height="18.0" rx="3" className="o3089-bar" style={{animationDelay:"1.4s"}} /><rect x="288" y="81.0" width="28" height="9.0" rx="3" className="o3089-bar" style={{animationDelay:"1.6s"}} /><rect x="324" y="54.0" width="28" height="36.0" rx="3" className="o3089-bar" style={{animationDelay:"1.8s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Find the busiest seven-day stretch against half the posts.</figcaption>
    </figure>
  )
}
