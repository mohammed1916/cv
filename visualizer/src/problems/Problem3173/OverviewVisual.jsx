export default function OverviewVisual() {
  return (
    <figure className="o3173" aria-label="Each output value is the OR of a neighbouring pair">
      <style>{`
.o3173 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3173 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3173 .o3173-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3173 .o3173-c { fill: var(--surface2); stroke: var(--border); }
.o3173 .o3173-hot { fill: var(--primary); }
.o3173 .o3173-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3173 .o3173-g { fill: var(--primary); opacity: 0.25; animation: o3173pulse 2.4s ease-in-out infinite; }
.o3173 .o3173-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3173draw 3.2s ease-in-out infinite; }
.o3173 .o3173-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3173 .o3173-sq { fill: var(--surface2); stroke: var(--border); }
.o3173 .o3173-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3173in 4s ease-in-out infinite; }
.o3173 .o3173-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3173 .o3173-dot { fill: var(--primary); }
.o3173 .o3173-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3173grow 2.8s ease-in-out infinite alternate; }
.o3173 .o3173-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3173flip 2.4s steps(2, jump-none) infinite; }
.o3173 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3173pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3173draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3173in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3173grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3173flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3173 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Each output value is the OR of a neighbouring pair">
        <g transform="translate(90,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3173-c" /><text x="16" y="20" className="o3173-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3173-c" /><text x="52" y="20" className="o3173-t" textAnchor="middle">2</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3173-c" /><text x="88" y="20" className="o3173-t" textAnchor="middle">3</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3173-c" /><text x="124" y="20" className="o3173-t" textAnchor="middle">4</text></g>
        <g transform="translate(120,90)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3173-c o3173-hot" /><text x="16" y="20" className="o3173-t" textAnchor="middle">3</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3173-c o3173-hot" /><text x="52" y="20" className="o3173-t" textAnchor="middle">3</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3173-c o3173-hot" /><text x="88" y="20" className="o3173-t" textAnchor="middle">7</text></g>
      </svg>
      <figcaption className="ov-cap">Each output is the OR of two neighbours.</figcaption>
    </figure>
  )
}
