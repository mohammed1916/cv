export default function OverviewVisual() {
  return (
    <figure className="o3115" aria-label="Largest gap between the positions of two primes">
      <style>{`
.o3115 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3115 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3115 .o3115-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3115 .o3115-c { fill: var(--surface2); stroke: var(--border); }
.o3115 .o3115-hot { fill: var(--primary); }
.o3115 .o3115-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3115 .o3115-g { fill: var(--primary); opacity: 0.25; animation: o3115pulse 2.4s ease-in-out infinite; }
.o3115 .o3115-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3115draw 3.2s ease-in-out infinite; }
.o3115 .o3115-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3115 .o3115-sq { fill: var(--surface2); stroke: var(--border); }
.o3115 .o3115-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3115in 4s ease-in-out infinite; }
.o3115 .o3115-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3115 .o3115-dot { fill: var(--primary); }
.o3115 .o3115-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3115grow 2.8s ease-in-out infinite alternate; }
.o3115 .o3115-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3115flip 2.4s steps(2, jump-none) infinite; }
.o3115 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3115pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3115draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3115in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3115grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3115flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3115 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Largest gap between the positions of two primes">
        <g transform="translate(40,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3115-c" /><text x="16" y="20" className="o3115-t" textAnchor="middle">4</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3115-c o3115-hot" /><text x="52" y="20" className="o3115-t" textAnchor="middle">7</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3115-c" /><text x="88" y="20" className="o3115-t" textAnchor="middle">9</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3115-c" /><text x="124" y="20" className="o3115-t" textAnchor="middle">11</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3115-c" /><text x="160" y="20" className="o3115-t" textAnchor="middle">8</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3115-c o3115-hot" /><text x="196" y="20" className="o3115-t" textAnchor="middle">13</text></g>
      </svg>
      <figcaption className="ov-cap">Find the widest gap between two prime positions.</figcaption>
    </figure>
  )
}
