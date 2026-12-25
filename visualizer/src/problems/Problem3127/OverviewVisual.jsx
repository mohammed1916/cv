export default function OverviewVisual() {
  return (
    <figure className="o3127" aria-label="Can a 3 by 3 grid of two colours form a one-colour 2 by 2 square?">
      <style>{`
.o3127 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3127 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3127 .o3127-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3127 .o3127-c { fill: var(--surface2); stroke: var(--border); }
.o3127 .o3127-hot { fill: var(--primary); }
.o3127 .o3127-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3127 .o3127-g { fill: var(--primary); opacity: 0.25; animation: o3127pulse 2.4s ease-in-out infinite; }
.o3127 .o3127-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3127draw 3.2s ease-in-out infinite; }
.o3127 .o3127-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3127 .o3127-sq { fill: var(--surface2); stroke: var(--border); }
.o3127 .o3127-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3127in 4s ease-in-out infinite; }
.o3127 .o3127-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3127 .o3127-dot { fill: var(--primary); }
.o3127 .o3127-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3127grow 2.8s ease-in-out infinite alternate; }
.o3127 .o3127-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3127flip 2.4s steps(2, jump-none) infinite; }
.o3127 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3127pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3127draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3127in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3127grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3127flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3127 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Can a 3 by 3 grid of two colours form a one-colour 2 by 2 square?">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"0.25s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"0.50s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"0.25s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"0.50s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"0.75s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"0.50s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"0.75s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3127-g" style={{animationDelay:"1.00s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Can one change make a single-colour 2 by 2 square?</figcaption>
    </figure>
  )
}
