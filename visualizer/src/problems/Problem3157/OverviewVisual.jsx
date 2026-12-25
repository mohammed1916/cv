export default function OverviewVisual() {
  return (
    <figure className="o3157" aria-label="Find the level whose node values sum to the smallest total">
      <style>{`
.o3157 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3157 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3157 .o3157-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3157 .o3157-c { fill: var(--surface2); stroke: var(--border); }
.o3157 .o3157-hot { fill: var(--primary); }
.o3157 .o3157-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3157 .o3157-g { fill: var(--primary); opacity: 0.25; animation: o3157pulse 2.4s ease-in-out infinite; }
.o3157 .o3157-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3157draw 3.2s ease-in-out infinite; }
.o3157 .o3157-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3157 .o3157-sq { fill: var(--surface2); stroke: var(--border); }
.o3157 .o3157-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3157in 4s ease-in-out infinite; }
.o3157 .o3157-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3157 .o3157-dot { fill: var(--primary); }
.o3157 .o3157-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3157grow 2.8s ease-in-out infinite alternate; }
.o3157 .o3157-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3157flip 2.4s steps(2, jump-none) infinite; }
.o3157 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3157pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3157draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3157in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3157grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3157flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3157 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Find the level whose node values sum to the smallest total">
        <g transform="translate(0,0)"><line x1="210" y1="20" x2="120" y2="70" pathLength="1" className="o3157-e" /><line x1="210" y1="20" x2="300" y2="70" pathLength="1" className="o3157-e" /><line x1="120" y1="70" x2="70" y2="120" pathLength="1" className="o3157-e" /><line x1="120" y1="70" x2="160" y2="120" pathLength="1" className="o3157-e" /><circle cx="210" cy="20" r="15" className="o3157-nd" /><text x="210" y="24" className="o3157-t" textAnchor="middle">5</text><circle cx="120" cy="70" r="15" className="o3157-nd" /><text x="120" y="74" className="o3157-t" textAnchor="middle">2</text><circle cx="300" cy="70" r="15" className="o3157-nd" /><text x="300" y="74" className="o3157-t" textAnchor="middle">9</text><circle cx="70" cy="120" r="15" className="o3157-nd" /><text x="70" y="124" className="o3157-t" textAnchor="middle">1</text><circle cx="160" cy="120" r="15" className="o3157-nd" /><text x="160" y="124" className="o3157-t" textAnchor="middle">7</text></g>
      </svg>
      <figcaption className="ov-cap">Find the level with the smallest node sum.</figcaption>
    </figure>
  )
}
