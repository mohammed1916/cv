export default function OverviewVisual() {
  return (
    <figure className="o3097" aria-label="A short window must reach the OR target">
      <style>{`
.o3097 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3097 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3097 .o3097-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3097 .o3097-c { fill: var(--surface2); stroke: var(--border); }
.o3097 .o3097-hot { fill: var(--primary); }
.o3097 .o3097-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3097 .o3097-g { fill: var(--primary); opacity: 0.25; animation: o3097pulse 2.4s ease-in-out infinite; }
.o3097 .o3097-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3097draw 3.2s ease-in-out infinite; }
.o3097 .o3097-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3097 .o3097-sq { fill: var(--surface2); stroke: var(--border); }
.o3097 .o3097-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3097in 4s ease-in-out infinite; }
.o3097 .o3097-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3097 .o3097-dot { fill: var(--primary); }
.o3097 .o3097-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3097grow 2.8s ease-in-out infinite alternate; }
.o3097 .o3097-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3097flip 2.4s steps(2, jump-none) infinite; }
.o3097 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3097pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3097draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3097in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3097grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3097flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3097k1 { from { transform: translateX(0px); } to { transform: translateX(36px); } }
@media (prefers-reduced-motion: reduce) { .o3097 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="A short window must reach the OR target">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3097-c" /><text x="16" y="20" className="o3097-t" textAnchor="middle">3</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3097-c" /><text x="52" y="20" className="o3097-t" textAnchor="middle">1</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3097-c" /><text x="88" y="20" className="o3097-t" textAnchor="middle">6</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3097-c" /><text x="124" y="20" className="o3097-t" textAnchor="middle">2</text><rect x="-3" y="-4" width="110" height="38" rx="7" className="o3097-win" style={{animation:"o3097k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Slide a window until the bitwise OR reaches the target.</figcaption>
    </figure>
  )
}
