export default function OverviewVisual() {
  return (
    <figure className="o3228" aria-label="Push every one to the end by moving ones right past zeros">
      <style>{`
.o3228 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3228 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3228 .o3228-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3228 .o3228-c { fill: var(--surface2); stroke: var(--border); }
.o3228 .o3228-hot { fill: var(--primary); }
.o3228 .o3228-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3228 .o3228-g { fill: var(--primary); opacity: 0.25; animation: o3228pulse 2.4s ease-in-out infinite; }
.o3228 .o3228-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3228draw 3.2s ease-in-out infinite; }
.o3228 .o3228-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3228 .o3228-sq { fill: var(--surface2); stroke: var(--border); }
.o3228 .o3228-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3228in 4s ease-in-out infinite; }
.o3228 .o3228-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3228 .o3228-dot { fill: var(--primary); }
.o3228 .o3228-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3228grow 2.8s ease-in-out infinite alternate; }
.o3228 .o3228-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3228flip 2.4s steps(2, jump-none) infinite; }
.o3228 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3228pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3228draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3228in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3228grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3228flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3228 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Push every one to the end by moving ones right past zeros">
        <g transform="translate(80,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3228-c o3228-hot" /><text x="16" y="20" className="o3228-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3228-c" /><text x="52" y="20" className="o3228-t" textAnchor="middle">0</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3228-c o3228-hot" /><text x="88" y="20" className="o3228-t" textAnchor="middle">1</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3228-c" /><text x="124" y="20" className="o3228-t" textAnchor="middle">0</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3228-c" /><text x="160" y="20" className="o3228-t" textAnchor="middle">0</text></g>
      </svg>
      <figcaption className="ov-cap">Count the moves that push all ones to the end.</figcaption>
    </figure>
  )
}
