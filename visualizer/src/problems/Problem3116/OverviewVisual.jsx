export default function OverviewVisual() {
  return (
    <figure className="o3116" aria-label="Find the k-th amount made from multiples of the coin values">
      <style>{`
.o3116 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3116 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3116 .o3116-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3116 .o3116-c { fill: var(--surface2); stroke: var(--border); }
.o3116 .o3116-hot { fill: var(--primary); }
.o3116 .o3116-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3116 .o3116-g { fill: var(--primary); opacity: 0.25; animation: o3116pulse 2.4s ease-in-out infinite; }
.o3116 .o3116-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3116draw 3.2s ease-in-out infinite; }
.o3116 .o3116-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3116 .o3116-sq { fill: var(--surface2); stroke: var(--border); }
.o3116 .o3116-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3116in 4s ease-in-out infinite; }
.o3116 .o3116-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3116 .o3116-dot { fill: var(--primary); }
.o3116 .o3116-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3116grow 2.8s ease-in-out infinite alternate; }
.o3116 .o3116-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3116flip 2.4s steps(2, jump-none) infinite; }
.o3116 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3116pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3116draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3116in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3116grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3116flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3116k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3116 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Find the k-th amount made from multiples of the coin values">
        <g transform="translate(10,60)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3116-box" /><text x="46.0" y="21" className="o3116-t" textAnchor="middle">multiples</text><line x1="94" y1="17" x2="108" y2="17" className="o3116-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3116-box" /><text x="156.0" y="21" className="o3116-t" textAnchor="middle">merge</text><line x1="204" y1="17" x2="218" y2="17" className="o3116-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3116-box" /><text x="266.0" y="21" className="o3116-t" textAnchor="middle">k-th</text><circle cx="0" cy="17" r="6" className="o3116-dot" style={{animation:"o3116k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">List multiples of each coin and count the k-th amount.</figcaption>
    </figure>
  )
}
