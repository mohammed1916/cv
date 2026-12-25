export default function OverviewVisual() {
  return (
    <figure className="o3132" aria-label="Remove two values, then find the shift matching the rest">
      <style>{`
.o3132 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3132 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3132 .o3132-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3132 .o3132-c { fill: var(--surface2); stroke: var(--border); }
.o3132 .o3132-hot { fill: var(--primary); }
.o3132 .o3132-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3132 .o3132-g { fill: var(--primary); opacity: 0.25; animation: o3132pulse 2.4s ease-in-out infinite; }
.o3132 .o3132-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3132draw 3.2s ease-in-out infinite; }
.o3132 .o3132-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3132 .o3132-sq { fill: var(--surface2); stroke: var(--border); }
.o3132 .o3132-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3132in 4s ease-in-out infinite; }
.o3132 .o3132-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3132 .o3132-dot { fill: var(--primary); }
.o3132 .o3132-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3132grow 2.8s ease-in-out infinite alternate; }
.o3132 .o3132-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3132flip 2.4s steps(2, jump-none) infinite; }
.o3132 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3132pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3132draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3132in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3132grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3132flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3132 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Remove two values, then find the shift matching the rest">
        <g transform="translate(90,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3132-c" /><text x="16" y="20" className="o3132-t" textAnchor="middle">5</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3132-c o3132-hot" /><text x="52" y="20" className="o3132-t" textAnchor="middle">9</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3132-c o3132-hot" /><text x="88" y="20" className="o3132-t" textAnchor="middle">2</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3132-c" /><text x="124" y="20" className="o3132-t" textAnchor="middle">7</text></g>
      </svg>
      <figcaption className="ov-cap">Drop two values and find the shift that matches the rest.</figcaption>
    </figure>
  )
}
