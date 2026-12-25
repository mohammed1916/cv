export default function OverviewVisual() {
  return (
    <figure className="o3085" aria-label="A window of width k must hold the remaining letter counts after deletions">
      <style>{`
.o3085 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3085 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3085 .o3085-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3085 .o3085-c { fill: var(--surface2); stroke: var(--border); }
.o3085 .o3085-hot { fill: var(--primary); }
.o3085 .o3085-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3085 .o3085-g { fill: var(--primary); opacity: 0.25; animation: o3085pulse 2.4s ease-in-out infinite; }
.o3085 .o3085-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3085draw 3.2s ease-in-out infinite; }
.o3085 .o3085-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3085 .o3085-sq { fill: var(--surface2); stroke: var(--border); }
.o3085 .o3085-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3085in 4s ease-in-out infinite; }
.o3085 .o3085-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3085 .o3085-dot { fill: var(--primary); }
.o3085 .o3085-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3085grow 2.8s ease-in-out infinite alternate; }
.o3085 .o3085-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3085flip 2.4s steps(2, jump-none) infinite; }
.o3085 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3085pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3085draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3085in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3085grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3085flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3085k1 { from { transform: translateX(0px); } to { transform: translateX(108px); } }
@media (prefers-reduced-motion: reduce) { .o3085 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="A window of width k must hold the remaining letter counts after deletions">
        <g transform="translate(40,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3085-c" /><text x="16" y="20" className="o3085-t" textAnchor="middle">m</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3085-c" /><text x="52" y="20" className="o3085-t" textAnchor="middle">n</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3085-c" /><text x="88" y="20" className="o3085-t" textAnchor="middle">o</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3085-c" /><text x="124" y="20" className="o3085-t" textAnchor="middle">p</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3085-c" /><text x="160" y="20" className="o3085-t" textAnchor="middle">q</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3085-c" /><text x="196" y="20" className="o3085-t" textAnchor="middle">r</text><rect x="-3" y="-4" width="110" height="38" rx="7" className="o3085-win" style={{animation:"o3085k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Delete the fewest letters so the rest fit a width-k window.</figcaption>
    </figure>
  )
}
