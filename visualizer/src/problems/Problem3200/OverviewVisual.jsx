export default function OverviewVisual() {
  return (
    <figure className="o3200" aria-label="Each row of the triangle uses one colour, with adjacent rows different">
      <style>{`
.o3200 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3200 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3200 .o3200-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3200 .o3200-c { fill: var(--surface2); stroke: var(--border); }
.o3200 .o3200-hot { fill: var(--primary); }
.o3200 .o3200-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3200 .o3200-g { fill: var(--primary); opacity: 0.25; animation: o3200pulse 2.4s ease-in-out infinite; }
.o3200 .o3200-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3200draw 3.2s ease-in-out infinite; }
.o3200 .o3200-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3200 .o3200-sq { fill: var(--surface2); stroke: var(--border); }
.o3200 .o3200-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3200in 4s ease-in-out infinite; }
.o3200 .o3200-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3200 .o3200-dot { fill: var(--primary); }
.o3200 .o3200-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3200grow 2.8s ease-in-out infinite alternate; }
.o3200 .o3200-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3200flip 2.4s steps(2, jump-none) infinite; }
.o3200 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3200pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3200draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3200in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3200grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3200flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3200 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Each row of the triangle uses one colour, with adjacent rows different">
        <g transform="translate(130,10)"><rect x="0" y="0" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.00s"}} /><rect x="26" y="0" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.00s"}} /><rect x="52" y="0" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.00s"}} /><rect x="0" y="26" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.35s"}} /><rect x="26" y="26" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.35s"}} /><rect x="52" y="26" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.35s"}} /><rect x="0" y="52" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.70s"}} /><rect x="26" y="52" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.70s"}} /><rect x="52" y="52" width="22" height="22" rx="4" className="o3200-g" style={{animationDelay:"0.70s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Stack rows of one colour each, with neighbours differing.</figcaption>
    </figure>
  )
}
