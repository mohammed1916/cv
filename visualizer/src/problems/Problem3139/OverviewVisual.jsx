export default function OverviewVisual() {
  return (
    <figure className="o3139" aria-label="Move values one step at a time toward one shared target">
      <style>{`
.o3139 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3139 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3139 .o3139-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3139 .o3139-c { fill: var(--surface2); stroke: var(--border); }
.o3139 .o3139-hot { fill: var(--primary); }
.o3139 .o3139-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3139 .o3139-g { fill: var(--primary); opacity: 0.25; animation: o3139pulse 2.4s ease-in-out infinite; }
.o3139 .o3139-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3139draw 3.2s ease-in-out infinite; }
.o3139 .o3139-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3139 .o3139-sq { fill: var(--surface2); stroke: var(--border); }
.o3139 .o3139-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3139in 4s ease-in-out infinite; }
.o3139 .o3139-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3139 .o3139-dot { fill: var(--primary); }
.o3139 .o3139-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3139grow 2.8s ease-in-out infinite alternate; }
.o3139 .o3139-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3139flip 2.4s steps(2, jump-none) infinite; }
.o3139 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3139pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3139draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3139in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3139grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3139flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3139 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Move values one step at a time toward one shared target">
        <g transform="translate(80,20)"><rect x="0" y="63.0" width="34" height="27.0" rx="3" className="o3139-bar" style={{animationDelay:"0.0s"}} /><rect x="42" y="27.000000000000007" width="34" height="62.99999999999999" rx="3" className="o3139-bar" style={{animationDelay:"0.2s"}} /><rect x="84" y="45.0" width="34" height="45.0" rx="3" className="o3139-bar" style={{animationDelay:"0.4s"}} /><rect x="126" y="9.0" width="34" height="81.0" rx="3" className="o3139-bar" style={{animationDelay:"0.6s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Move each value toward a shared target, one step at a time.</figcaption>
    </figure>
  )
}
