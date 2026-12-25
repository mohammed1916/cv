export default function OverviewVisual() {
  return (
    <figure className="o3140" aria-label="Longest runs of free seats, with first, last and length">
      <style>{`
.o3140 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3140 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3140 .o3140-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3140 .o3140-c { fill: var(--surface2); stroke: var(--border); }
.o3140 .o3140-hot { fill: var(--primary); }
.o3140 .o3140-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3140 .o3140-g { fill: var(--primary); opacity: 0.25; animation: o3140pulse 2.4s ease-in-out infinite; }
.o3140 .o3140-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3140draw 3.2s ease-in-out infinite; }
.o3140 .o3140-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3140 .o3140-sq { fill: var(--surface2); stroke: var(--border); }
.o3140 .o3140-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3140in 4s ease-in-out infinite; }
.o3140 .o3140-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3140 .o3140-dot { fill: var(--primary); }
.o3140 .o3140-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3140grow 2.8s ease-in-out infinite alternate; }
.o3140 .o3140-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3140flip 2.4s steps(2, jump-none) infinite; }
.o3140 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3140pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3140draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3140in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3140grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3140flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3140 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Longest runs of free seats, with first, last and length">
        <g transform="translate(40,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3140-c" /><text x="16" y="20" className="o3140-t" textAnchor="middle">x</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3140-c o3140-hot" /><text x="52" y="20" className="o3140-t" textAnchor="middle">.</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3140-c o3140-hot" /><text x="88" y="20" className="o3140-t" textAnchor="middle">.</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3140-c o3140-hot" /><text x="124" y="20" className="o3140-t" textAnchor="middle">.</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3140-c" /><text x="160" y="20" className="o3140-t" textAnchor="middle">x</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3140-c o3140-hot" /><text x="196" y="20" className="o3140-t" textAnchor="middle">.</text><rect x="216" y="0" width="32" height="30" rx="5" className="o3140-c o3140-hot" /><text x="232" y="20" className="o3140-t" textAnchor="middle">.</text></g>
      </svg>
      <figcaption className="ov-cap">Find the longest runs of free seats.</figcaption>
    </figure>
  )
}
