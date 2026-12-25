export default function OverviewVisual() {
  return (
    <figure className="o3120" aria-label="Letters that appear in both lowercase and uppercase">
      <style>{`
.o3120 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3120 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3120 .o3120-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3120 .o3120-c { fill: var(--surface2); stroke: var(--border); }
.o3120 .o3120-hot { fill: var(--primary); }
.o3120 .o3120-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3120 .o3120-g { fill: var(--primary); opacity: 0.25; animation: o3120pulse 2.4s ease-in-out infinite; }
.o3120 .o3120-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3120draw 3.2s ease-in-out infinite; }
.o3120 .o3120-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3120 .o3120-sq { fill: var(--surface2); stroke: var(--border); }
.o3120 .o3120-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3120in 4s ease-in-out infinite; }
.o3120 .o3120-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3120 .o3120-dot { fill: var(--primary); }
.o3120 .o3120-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3120grow 2.8s ease-in-out infinite alternate; }
.o3120 .o3120-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3120flip 2.4s steps(2, jump-none) infinite; }
.o3120 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3120pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3120draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3120in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3120grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3120flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3120 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Letters that appear in both lowercase and uppercase">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3120-c o3120-hot" /><text x="16" y="20" className="o3120-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3120-c" /><text x="52" y="20" className="o3120-t" textAnchor="middle">B</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3120-c" /><text x="88" y="20" className="o3120-t" textAnchor="middle">c</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3120-c" /><text x="124" y="20" className="o3120-t" textAnchor="middle">D</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3120-c" /><text x="160" y="20" className="o3120-t" textAnchor="middle">e</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3120-c o3120-hot" /><text x="196" y="20" className="o3120-t" textAnchor="middle">A</text></g>
      </svg>
      <figcaption className="ov-cap">Count letters that appear in both cases.</figcaption>
    </figure>
  )
}
