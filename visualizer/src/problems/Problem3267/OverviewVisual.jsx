export default function OverviewVisual() {
  return (
    <figure className="o3267" aria-label="Index pairs equal after at most two digit swaps, leading zeros allowed">
      <style>{`
.o3267 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3267 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3267 .o3267-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3267 .o3267-c { fill: var(--surface2); stroke: var(--border); }
.o3267 .o3267-hot { fill: var(--primary); }
.o3267 .o3267-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3267 .o3267-g { fill: var(--primary); opacity: 0.25; animation: o3267pulse 2.4s ease-in-out infinite; }
.o3267 .o3267-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3267draw 3.2s ease-in-out infinite; }
.o3267 .o3267-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3267 .o3267-sq { fill: var(--surface2); stroke: var(--border); }
.o3267 .o3267-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3267in 4s ease-in-out infinite; }
.o3267 .o3267-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3267 .o3267-dot { fill: var(--primary); }
.o3267 .o3267-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3267grow 2.8s ease-in-out infinite alternate; }
.o3267 .o3267-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3267flip 2.4s steps(2, jump-none) infinite; }
.o3267 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3267pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3267draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3267in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3267grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3267flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3267 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Index pairs equal after at most two digit swaps, leading zeros allowed">
        <g transform="translate(130,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3267-c" /><text x="16" y="20" className="o3267-t" textAnchor="middle">102</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3267-c" /><text x="52" y="20" className="o3267-t" textAnchor="middle">210</text></g>
      </svg>
      <figcaption className="ov-cap">Count pairs that match after up to two digit swaps.</figcaption>
    </figure>
  )
}
