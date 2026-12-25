export default function OverviewVisual() {
  return (
    <figure className="o3256" aria-label="Three rooks with no shared row or column, maximising the sum">
      <style>{`
.o3256 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3256 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3256 .o3256-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3256 .o3256-c { fill: var(--surface2); stroke: var(--border); }
.o3256 .o3256-hot { fill: var(--primary); }
.o3256 .o3256-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3256 .o3256-g { fill: var(--primary); opacity: 0.25; animation: o3256pulse 2.4s ease-in-out infinite; }
.o3256 .o3256-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3256draw 3.2s ease-in-out infinite; }
.o3256 .o3256-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3256 .o3256-sq { fill: var(--surface2); stroke: var(--border); }
.o3256 .o3256-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3256in 4s ease-in-out infinite; }
.o3256 .o3256-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3256 .o3256-dot { fill: var(--primary); }
.o3256 .o3256-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3256grow 2.8s ease-in-out infinite alternate; }
.o3256 .o3256-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3256flip 2.4s steps(2, jump-none) infinite; }
.o3256 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3256pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3256draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3256in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3256grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3256flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3256 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Three rooks with no shared row or column, maximising the sum">
        <g transform="translate(150,0)"><rect x="0" y="0" width="26" height="26" className="o3256-sq" /><rect x="26" y="0" width="26" height="26" className="o3256-sq" /><rect x="52" y="0" width="26" height="26" className="o3256-sq" /><rect x="78" y="0" width="26" height="26" className="o3256-sq" /><rect x="0" y="26" width="26" height="26" className="o3256-sq" /><rect x="26" y="26" width="26" height="26" className="o3256-sq" /><rect x="52" y="26" width="26" height="26" className="o3256-sq" /><rect x="78" y="26" width="26" height="26" className="o3256-sq" /><rect x="0" y="52" width="26" height="26" className="o3256-sq" /><rect x="26" y="52" width="26" height="26" className="o3256-sq" /><rect x="52" y="52" width="26" height="26" className="o3256-sq" /><rect x="78" y="52" width="26" height="26" className="o3256-sq" /><rect x="0" y="78" width="26" height="26" className="o3256-sq" /><rect x="26" y="78" width="26" height="26" className="o3256-sq" /><rect x="52" y="78" width="26" height="26" className="o3256-sq" /><rect x="78" y="78" width="26" height="26" className="o3256-sq" /><text x="39.0" y="19.0" textAnchor="middle" className="o3256-p" style={{animationDelay:"0.0s"}}>&#9820;</text><text x="91.0" y="45.0" textAnchor="middle" className="o3256-p" style={{animationDelay:"1.2s"}}>&#9820;</text><text x="13.0" y="71.0" textAnchor="middle" className="o3256-p" style={{animationDelay:"2.4s"}}>&#9820;</text></g>
      </svg>
      <figcaption className="ov-cap">Place three rooks for the largest value sum.</figcaption>
    </figure>
  )
}
