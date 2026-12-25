export default function OverviewVisual() {
  return (
    <figure className="o3269" aria-label="Two strictly increasing arrays from input lists, kept distinct at each position">
      <style>{`
.o3269 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3269 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3269 .o3269-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3269 .o3269-c { fill: var(--surface2); stroke: var(--border); }
.o3269 .o3269-hot { fill: var(--primary); }
.o3269 .o3269-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3269 .o3269-g { fill: var(--primary); opacity: 0.25; animation: o3269pulse 2.4s ease-in-out infinite; }
.o3269 .o3269-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3269draw 3.2s ease-in-out infinite; }
.o3269 .o3269-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3269 .o3269-sq { fill: var(--surface2); stroke: var(--border); }
.o3269 .o3269-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3269in 4s ease-in-out infinite; }
.o3269 .o3269-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3269 .o3269-dot { fill: var(--primary); }
.o3269 .o3269-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3269grow 2.8s ease-in-out infinite alternate; }
.o3269 .o3269-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3269flip 2.4s steps(2, jump-none) infinite; }
.o3269 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3269pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3269draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3269in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3269grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3269flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3269 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Two strictly increasing arrays from input lists, kept distinct at each position">
        <g transform="translate(60,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3269-c" /><text x="16" y="20" className="o3269-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3269-c" /><text x="52" y="20" className="o3269-t" textAnchor="middle">3</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3269-c" /><text x="88" y="20" className="o3269-t" textAnchor="middle">5</text></g>
        <g transform="translate(60,90)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3269-c" /><text x="16" y="20" className="o3269-t" textAnchor="middle">2</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3269-c" /><text x="52" y="20" className="o3269-t" textAnchor="middle">4</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3269-c" /><text x="88" y="20" className="o3269-t" textAnchor="middle">6</text></g>
      </svg>
      <figcaption className="ov-cap">Pick values from each list to build two rising arrays.</figcaption>
    </figure>
  )
}
