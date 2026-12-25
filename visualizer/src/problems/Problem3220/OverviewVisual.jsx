export default function OverviewVisual() {
  return (
    <figure className="o3220" aria-label="Odd and even transaction totals for each date">
      <style>{`
.o3220 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3220 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3220 .o3220-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3220 .o3220-c { fill: var(--surface2); stroke: var(--border); }
.o3220 .o3220-hot { fill: var(--primary); }
.o3220 .o3220-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3220 .o3220-g { fill: var(--primary); opacity: 0.25; animation: o3220pulse 2.4s ease-in-out infinite; }
.o3220 .o3220-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3220draw 3.2s ease-in-out infinite; }
.o3220 .o3220-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3220 .o3220-sq { fill: var(--surface2); stroke: var(--border); }
.o3220 .o3220-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3220in 4s ease-in-out infinite; }
.o3220 .o3220-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3220 .o3220-dot { fill: var(--primary); }
.o3220 .o3220-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3220grow 2.8s ease-in-out infinite alternate; }
.o3220 .o3220-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3220flip 2.4s steps(2, jump-none) infinite; }
.o3220 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3220pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3220draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3220in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3220grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3220flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3220 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Odd and even transaction totals for each date">
        <g transform="translate(130,20)"><rect x="0" y="54.0" width="34" height="36.0" rx="3" className="o3220-bar" style={{animationDelay:"0.0s"}} /><rect x="42" y="27.000000000000007" width="34" height="62.99999999999999" rx="3" className="o3220-bar" style={{animationDelay:"0.2s"}} /><rect x="84" y="63.0" width="34" height="27.0" rx="3" className="o3220-bar" style={{animationDelay:"0.4s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Split each date's totals into odd and even.</figcaption>
    </figure>
  )
}
