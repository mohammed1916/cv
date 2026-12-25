export default function OverviewVisual() {
  return (
    <figure className="o3273" aria-label="Least total damage taken while defeating enemies with limited attacks">
      <style>{`
.o3273 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3273 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3273 .o3273-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3273 .o3273-c { fill: var(--surface2); stroke: var(--border); }
.o3273 .o3273-hot { fill: var(--primary); }
.o3273 .o3273-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3273 .o3273-g { fill: var(--primary); opacity: 0.25; animation: o3273pulse 2.4s ease-in-out infinite; }
.o3273 .o3273-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3273draw 3.2s ease-in-out infinite; }
.o3273 .o3273-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3273 .o3273-sq { fill: var(--surface2); stroke: var(--border); }
.o3273 .o3273-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3273in 4s ease-in-out infinite; }
.o3273 .o3273-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3273 .o3273-dot { fill: var(--primary); }
.o3273 .o3273-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3273grow 2.8s ease-in-out infinite alternate; }
.o3273 .o3273-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3273flip 2.4s steps(2, jump-none) infinite; }
.o3273 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3273pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3273draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3273in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3273grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3273flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3273 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Least total damage taken while defeating enemies with limited attacks">
        <g transform="translate(110,20)"><rect x="0" y="9.0" width="34" height="81.0" rx="3" className="o3273-bar" style={{animationDelay:"0.0s"}} /><rect x="42" y="54.0" width="34" height="36.0" rx="3" className="o3273-bar" style={{animationDelay:"0.2s"}} /><rect x="84" y="27.000000000000007" width="34" height="62.99999999999999" rx="3" className="o3273-bar" style={{animationDelay:"0.4s"}} /></g>
      </svg>
      <figcaption className="ov-cap">Defeat enemies to minimise the damage taken.</figcaption>
    </figure>
  )
}
