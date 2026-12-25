export default function OverviewVisual() {
  return (
    <figure className="o3208" aria-label="Alternating groups of a fixed length on a circle">
      <style>{`
.o3208 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3208 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3208 .o3208-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3208 .o3208-c { fill: var(--surface2); stroke: var(--border); }
.o3208 .o3208-hot { fill: var(--primary); }
.o3208 .o3208-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3208 .o3208-g { fill: var(--primary); opacity: 0.25; animation: o3208pulse 2.4s ease-in-out infinite; }
.o3208 .o3208-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3208draw 3.2s ease-in-out infinite; }
.o3208 .o3208-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3208 .o3208-sq { fill: var(--surface2); stroke: var(--border); }
.o3208 .o3208-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3208in 4s ease-in-out infinite; }
.o3208 .o3208-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3208 .o3208-dot { fill: var(--primary); }
.o3208 .o3208-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3208grow 2.8s ease-in-out infinite alternate; }
.o3208 .o3208-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3208flip 2.4s steps(2, jump-none) infinite; }
.o3208 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3208pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3208draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3208in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3208grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3208flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3208k1 { from { transform: translateX(0px); } to { transform: translateX(108px); } }
@media (prefers-reduced-motion: reduce) { .o3208 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Alternating groups of a fixed length on a circle">
        <g transform="translate(40,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3208-c" /><text x="16" y="20" className="o3208-t" textAnchor="middle">r</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3208-c" /><text x="52" y="20" className="o3208-t" textAnchor="middle">g</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3208-c" /><text x="88" y="20" className="o3208-t" textAnchor="middle">r</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3208-c" /><text x="124" y="20" className="o3208-t" textAnchor="middle">g</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3208-c" /><text x="160" y="20" className="o3208-t" textAnchor="middle">r</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3208-c" /><text x="196" y="20" className="o3208-t" textAnchor="middle">g</text><rect x="-3" y="-4" width="110" height="38" rx="7" className="o3208-win" style={{animation:"o3208k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Count alternating windows of a fixed length on a circle.</figcaption>
    </figure>
  )
}
