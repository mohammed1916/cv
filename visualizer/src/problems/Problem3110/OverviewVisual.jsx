export default function OverviewVisual() {
  return (
    <figure className="o3110" aria-label="Add the gap between each neighbouring pair of letter codes">
      <style>{`
.o3110 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3110 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3110 .o3110-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3110 .o3110-c { fill: var(--surface2); stroke: var(--border); }
.o3110 .o3110-hot { fill: var(--primary); }
.o3110 .o3110-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3110 .o3110-g { fill: var(--primary); opacity: 0.25; animation: o3110pulse 2.4s ease-in-out infinite; }
.o3110 .o3110-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3110draw 3.2s ease-in-out infinite; }
.o3110 .o3110-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3110 .o3110-sq { fill: var(--surface2); stroke: var(--border); }
.o3110 .o3110-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3110in 4s ease-in-out infinite; }
.o3110 .o3110-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3110 .o3110-dot { fill: var(--primary); }
.o3110 .o3110-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3110grow 2.8s ease-in-out infinite alternate; }
.o3110 .o3110-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3110flip 2.4s steps(2, jump-none) infinite; }
.o3110 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3110pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3110draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3110in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3110grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3110flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3110k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3110 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Add the gap between each neighbouring pair of letter codes">
        <g transform="translate(80,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3110-c" /><text x="16" y="20" className="o3110-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3110-c" /><text x="52" y="20" className="o3110-t" textAnchor="middle">z</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3110-c" /><text x="88" y="20" className="o3110-t" textAnchor="middle">b</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3110-c" /><text x="124" y="20" className="o3110-t" textAnchor="middle">c</text></g>
        <g transform="translate(10,110)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3110-box" /><text x="46.0" y="21" className="o3110-t" textAnchor="middle">gap 1</text><line x1="94" y1="17" x2="108" y2="17" className="o3110-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3110-box" /><text x="156.0" y="21" className="o3110-t" textAnchor="middle">gap 2</text><line x1="204" y1="17" x2="218" y2="17" className="o3110-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3110-box" /><text x="266.0" y="21" className="o3110-t" textAnchor="middle">sum</text><circle cx="0" cy="17" r="6" className="o3110-dot" style={{animation:"o3110k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Score a string by the gaps between neighbouring letters.</figcaption>
    </figure>
  )
}
