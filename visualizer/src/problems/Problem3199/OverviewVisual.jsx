export default function OverviewVisual() {
  return (
    <figure className="o3199" aria-label="Pick one value from each array whose XOR has an even set-bit count">
      <style>{`
.o3199 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3199 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3199 .o3199-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3199 .o3199-c { fill: var(--surface2); stroke: var(--border); }
.o3199 .o3199-hot { fill: var(--primary); }
.o3199 .o3199-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3199 .o3199-g { fill: var(--primary); opacity: 0.25; animation: o3199pulse 2.4s ease-in-out infinite; }
.o3199 .o3199-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3199draw 3.2s ease-in-out infinite; }
.o3199 .o3199-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3199 .o3199-sq { fill: var(--surface2); stroke: var(--border); }
.o3199 .o3199-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3199in 4s ease-in-out infinite; }
.o3199 .o3199-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3199 .o3199-dot { fill: var(--primary); }
.o3199 .o3199-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3199grow 2.8s ease-in-out infinite alternate; }
.o3199 .o3199-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3199flip 2.4s steps(2, jump-none) infinite; }
.o3199 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3199pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3199draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3199in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3199grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3199flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3199 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Pick one value from each array whose XOR has an even set-bit count">
        <g transform="translate(150,15)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3199-c" /><text x="16" y="20" className="o3199-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3199-c" /><text x="52" y="20" className="o3199-t" textAnchor="middle">2</text></g>
        <g transform="translate(150,60)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3199-c" /><text x="16" y="20" className="o3199-t" textAnchor="middle">3</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3199-c" /><text x="52" y="20" className="o3199-t" textAnchor="middle">4</text></g>
        <g transform="translate(150,105)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3199-c" /><text x="16" y="20" className="o3199-t" textAnchor="middle">5</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3199-c" /><text x="52" y="20" className="o3199-t" textAnchor="middle">6</text></g>
      </svg>
      <figcaption className="ov-cap">Pick one value from each array with an even XOR bit count.</figcaption>
    </figure>
  )
}
