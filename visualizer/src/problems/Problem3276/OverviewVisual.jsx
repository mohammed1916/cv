export default function OverviewVisual() {
  return (
    <figure className="o3276" aria-label="Choose one cell per row with distinct values for the largest total">
      <style>{`
.o3276 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3276 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3276 .o3276-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3276 .o3276-c { fill: var(--surface2); stroke: var(--border); }
.o3276 .o3276-hot { fill: var(--primary); }
.o3276 .o3276-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3276 .o3276-g { fill: var(--primary); opacity: 0.25; animation: o3276pulse 2.4s ease-in-out infinite; }
.o3276 .o3276-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3276draw 3.2s ease-in-out infinite; }
.o3276 .o3276-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3276 .o3276-sq { fill: var(--surface2); stroke: var(--border); }
.o3276 .o3276-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3276in 4s ease-in-out infinite; }
.o3276 .o3276-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3276 .o3276-dot { fill: var(--primary); }
.o3276 .o3276-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3276grow 2.8s ease-in-out infinite alternate; }
.o3276 .o3276-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3276flip 2.4s steps(2, jump-none) infinite; }
.o3276 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3276pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3276draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3276in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3276grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3276flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3276 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Choose one cell per row with distinct values for the largest total">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.00s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.00s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.35s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.35s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.35s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.70s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.70s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3276-g" style={{animationDelay:"0.70s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Pick one cell per row for the largest total.</figcaption>
    </figure>
  )
}
