export default function OverviewVisual() {
  return (
    <figure className="o3247" aria-label="Count subsets whose element sum is odd">
      <style>{`
.o3247 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3247 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3247 .o3247-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3247 .o3247-c { fill: var(--surface2); stroke: var(--border); }
.o3247 .o3247-hot { fill: var(--primary); }
.o3247 .o3247-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3247 .o3247-g { fill: var(--primary); opacity: 0.25; animation: o3247pulse 2.4s ease-in-out infinite; }
.o3247 .o3247-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3247draw 3.2s ease-in-out infinite; }
.o3247 .o3247-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3247 .o3247-sq { fill: var(--surface2); stroke: var(--border); }
.o3247 .o3247-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3247in 4s ease-in-out infinite; }
.o3247 .o3247-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3247 .o3247-dot { fill: var(--primary); }
.o3247 .o3247-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3247grow 2.8s ease-in-out infinite alternate; }
.o3247 .o3247-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3247flip 2.4s steps(2, jump-none) infinite; }
.o3247 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3247pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3247draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3247in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3247grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3247flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3247 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Count subsets whose element sum is odd">
        <g transform="translate(110,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3247-c o3247-hot" /><text x="16" y="20" className="o3247-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3247-c" /><text x="52" y="20" className="o3247-t" textAnchor="middle">2</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3247-c o3247-hot" /><text x="88" y="20" className="o3247-t" textAnchor="middle">3</text></g>
      </svg>
      <figcaption className="ov-cap">Count subsets with an odd sum.</figcaption>
    </figure>
  )
}
