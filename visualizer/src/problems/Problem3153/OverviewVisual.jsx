export default function OverviewVisual() {
  return (
    <figure className="o3153" aria-label="Sum digit differences over pairs with the same length">
      <style>{`
.o3153 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3153 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3153 .o3153-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3153 .o3153-c { fill: var(--surface2); stroke: var(--border); }
.o3153 .o3153-hot { fill: var(--primary); }
.o3153 .o3153-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3153 .o3153-g { fill: var(--primary); opacity: 0.25; animation: o3153pulse 2.4s ease-in-out infinite; }
.o3153 .o3153-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3153draw 3.2s ease-in-out infinite; }
.o3153 .o3153-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3153 .o3153-sq { fill: var(--surface2); stroke: var(--border); }
.o3153 .o3153-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3153in 4s ease-in-out infinite; }
.o3153 .o3153-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3153 .o3153-dot { fill: var(--primary); }
.o3153 .o3153-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3153grow 2.8s ease-in-out infinite alternate; }
.o3153 .o3153-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3153flip 2.4s steps(2, jump-none) infinite; }
.o3153 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3153pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3153draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3153in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3153grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3153flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3153 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Sum digit differences over pairs with the same length">
        <g transform="translate(110,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3153-c" /><text x="16" y="20" className="o3153-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3153-c" /><text x="52" y="20" className="o3153-t" textAnchor="middle">2</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3153-c" /><text x="88" y="20" className="o3153-t" textAnchor="middle">3</text></g>
        <g transform="translate(110,90)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3153-c" /><text x="16" y="20" className="o3153-t" textAnchor="middle">4</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3153-c" /><text x="52" y="20" className="o3153-t" textAnchor="middle">5</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3153-c" /><text x="88" y="20" className="o3153-t" textAnchor="middle">6</text></g>
      </svg>
      <figcaption className="ov-cap">Sum the digit differences for pairs of equal length.</figcaption>
    </figure>
  )
}
