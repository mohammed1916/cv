export default function OverviewVisual() {
  return (
    <figure className="o3189" aria-label="Rooks that never attack each other, with the fewest moves">
      <style>{`
.o3189 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3189 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3189 .o3189-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3189 .o3189-c { fill: var(--surface2); stroke: var(--border); }
.o3189 .o3189-hot { fill: var(--primary); }
.o3189 .o3189-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3189 .o3189-g { fill: var(--primary); opacity: 0.25; animation: o3189pulse 2.4s ease-in-out infinite; }
.o3189 .o3189-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3189draw 3.2s ease-in-out infinite; }
.o3189 .o3189-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3189 .o3189-sq { fill: var(--surface2); stroke: var(--border); }
.o3189 .o3189-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3189in 4s ease-in-out infinite; }
.o3189 .o3189-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3189 .o3189-dot { fill: var(--primary); }
.o3189 .o3189-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3189grow 2.8s ease-in-out infinite alternate; }
.o3189 .o3189-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3189flip 2.4s steps(2, jump-none) infinite; }
.o3189 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3189pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3189draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3189in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3189grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3189flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3189 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Rooks that never attack each other, with the fewest moves">
        <g transform="translate(150,0)"><rect x="0" y="0" width="26" height="26" className="o3189-sq" /><rect x="26" y="0" width="26" height="26" className="o3189-sq" /><rect x="52" y="0" width="26" height="26" className="o3189-sq" /><rect x="78" y="0" width="26" height="26" className="o3189-sq" /><rect x="0" y="26" width="26" height="26" className="o3189-sq" /><rect x="26" y="26" width="26" height="26" className="o3189-sq" /><rect x="52" y="26" width="26" height="26" className="o3189-sq" /><rect x="78" y="26" width="26" height="26" className="o3189-sq" /><rect x="0" y="52" width="26" height="26" className="o3189-sq" /><rect x="26" y="52" width="26" height="26" className="o3189-sq" /><rect x="52" y="52" width="26" height="26" className="o3189-sq" /><rect x="78" y="52" width="26" height="26" className="o3189-sq" /><rect x="0" y="78" width="26" height="26" className="o3189-sq" /><rect x="26" y="78" width="26" height="26" className="o3189-sq" /><rect x="52" y="78" width="26" height="26" className="o3189-sq" /><rect x="78" y="78" width="26" height="26" className="o3189-sq" /><text x="13.0" y="19.0" textAnchor="middle" className="o3189-p" style={{animationDelay:"0.0s"}}>&#9820;</text><text x="65.0" y="45.0" textAnchor="middle" className="o3189-p" style={{animationDelay:"1.2s"}}>&#9820;</text><text x="39.0" y="71.0" textAnchor="middle" className="o3189-p" style={{animationDelay:"2.4s"}}>&#9820;</text><text x="91.0" y="97.0" textAnchor="middle" className="o3189-p" style={{animationDelay:"3.6s"}}>&#9820;</text></g>
      </svg>
      <figcaption className="ov-cap">Move rooks so no two share a row or column.</figcaption>
    </figure>
  )
}
