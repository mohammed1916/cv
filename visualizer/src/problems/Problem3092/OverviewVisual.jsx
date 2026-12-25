export default function OverviewVisual() {
  return (
    <figure className="o3092" aria-label="After each ID change, the top count is recorded">
      <style>{`
.o3092 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3092 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3092 .o3092-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3092 .o3092-c { fill: var(--surface2); stroke: var(--border); }
.o3092 .o3092-hot { fill: var(--primary); }
.o3092 .o3092-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3092 .o3092-g { fill: var(--primary); opacity: 0.25; animation: o3092pulse 2.4s ease-in-out infinite; }
.o3092 .o3092-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3092draw 3.2s ease-in-out infinite; }
.o3092 .o3092-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3092 .o3092-sq { fill: var(--surface2); stroke: var(--border); }
.o3092 .o3092-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3092in 4s ease-in-out infinite; }
.o3092 .o3092-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3092 .o3092-dot { fill: var(--primary); }
.o3092 .o3092-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3092grow 2.8s ease-in-out infinite alternate; }
.o3092 .o3092-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3092flip 2.4s steps(2, jump-none) infinite; }
.o3092 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3092pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3092draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3092in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3092grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3092flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3092 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="After each ID change, the top count is recorded">
        <g transform="translate(60,20)"><rect x="0" y="63.0" width="36" height="27.0" rx="3" className="o3092-bar" style={{animationDelay:"0.0s"}} /><rect x="44" y="36.0" width="36" height="54.0" rx="3" className="o3092-bar" style={{animationDelay:"0.2s"}} /><rect x="88" y="9.0" width="36" height="81.0" rx="3" className="o3092-bar" style={{animationDelay:"0.4s"}} /><rect x="132" y="45.0" width="36" height="45.0" rx="3" className="o3092-bar" style={{animationDelay:"0.6s"}} /><rect x="176" y="27.000000000000007" width="36" height="62.99999999999999" rx="3" className="o3092-bar" style={{animationDelay:"0.8s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Track the largest count after each change.</figcaption>
    </figure>
  )
}
