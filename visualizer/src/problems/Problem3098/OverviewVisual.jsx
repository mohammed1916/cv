export default function OverviewVisual() {
  return (
    <figure className="o3098" aria-label="Sorted values give adjacent gaps, and the smallest gap is the power">
      <style>{`
.o3098 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3098 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3098 .o3098-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3098 .o3098-c { fill: var(--surface2); stroke: var(--border); }
.o3098 .o3098-hot { fill: var(--primary); }
.o3098 .o3098-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3098 .o3098-g { fill: var(--primary); opacity: 0.25; animation: o3098pulse 2.4s ease-in-out infinite; }
.o3098 .o3098-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3098draw 3.2s ease-in-out infinite; }
.o3098 .o3098-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3098 .o3098-sq { fill: var(--surface2); stroke: var(--border); }
.o3098 .o3098-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3098in 4s ease-in-out infinite; }
.o3098 .o3098-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3098 .o3098-dot { fill: var(--primary); }
.o3098 .o3098-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3098grow 2.8s ease-in-out infinite alternate; }
.o3098 .o3098-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3098flip 2.4s steps(2, jump-none) infinite; }
.o3098 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3098pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3098draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3098in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3098grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3098flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3098k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3098 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Sorted values give adjacent gaps, and the smallest gap is the power">
        <g transform="translate(60,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3098-c" /><text x="16" y="20" className="o3098-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3098-c o3098-hot" /><text x="52" y="20" className="o3098-t" textAnchor="middle">4</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3098-c o3098-hot" /><text x="88" y="20" className="o3098-t" textAnchor="middle">6</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3098-c" /><text x="124" y="20" className="o3098-t" textAnchor="middle">9</text></g>
        <g transform="translate(10,90)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3098-box" /><text x="46.0" y="21" className="o3098-t" textAnchor="middle">sort</text><line x1="94" y1="17" x2="108" y2="17" className="o3098-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3098-box" /><text x="156.0" y="21" className="o3098-t" textAnchor="middle">gaps</text><line x1="204" y1="17" x2="218" y2="17" className="o3098-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3098-box" /><text x="266.0" y="21" className="o3098-t" textAnchor="middle">sum powers</text><circle cx="0" cy="17" r="6" className="o3098-dot" style={{animation:"o3098k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Sort the values, take the smallest gap, and sum the powers.</figcaption>
    </figure>
  )
}
