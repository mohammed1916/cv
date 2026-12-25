export default function OverviewVisual() {
  return (
    <figure className="o3245" aria-label="Alternating colour groups on a circle for a size query">
      <style>{`
.o3245 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3245 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3245 .o3245-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3245 .o3245-c { fill: var(--surface2); stroke: var(--border); }
.o3245 .o3245-hot { fill: var(--primary); }
.o3245 .o3245-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3245 .o3245-g { fill: var(--primary); opacity: 0.25; animation: o3245pulse 2.4s ease-in-out infinite; }
.o3245 .o3245-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3245draw 3.2s ease-in-out infinite; }
.o3245 .o3245-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3245 .o3245-sq { fill: var(--surface2); stroke: var(--border); }
.o3245 .o3245-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3245in 4s ease-in-out infinite; }
.o3245 .o3245-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3245 .o3245-dot { fill: var(--primary); }
.o3245 .o3245-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3245grow 2.8s ease-in-out infinite alternate; }
.o3245 .o3245-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3245flip 2.4s steps(2, jump-none) infinite; }
.o3245 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3245pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3245draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3245in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3245grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3245flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3245k1 { from { transform: translateX(0px); } to { transform: translateX(72px); } }
@media (prefers-reduced-motion: reduce) { .o3245 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Alternating colour groups on a circle for a size query">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3245-c" /><text x="16" y="20" className="o3245-t" textAnchor="middle">r</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3245-c" /><text x="52" y="20" className="o3245-t" textAnchor="middle">g</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3245-c" /><text x="88" y="20" className="o3245-t" textAnchor="middle">r</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3245-c" /><text x="124" y="20" className="o3245-t" textAnchor="middle">g</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3245-c" /><text x="160" y="20" className="o3245-t" textAnchor="middle">r</text><rect x="-3" y="-4" width="110" height="38" rx="7" className="o3245-win" style={{animation:"o3245k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Count alternating groups of a given size.</figcaption>
    </figure>
  )
}
