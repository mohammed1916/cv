export default function OverviewVisual() {
  return (
    <figure className="o3264" aria-label="Apply k multiplications, each on the smallest value">
      <style>{`
.o3264 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3264 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3264 .o3264-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3264 .o3264-c { fill: var(--surface2); stroke: var(--border); }
.o3264 .o3264-hot { fill: var(--primary); }
.o3264 .o3264-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3264 .o3264-g { fill: var(--primary); opacity: 0.25; animation: o3264pulse 2.4s ease-in-out infinite; }
.o3264 .o3264-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3264draw 3.2s ease-in-out infinite; }
.o3264 .o3264-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3264 .o3264-sq { fill: var(--surface2); stroke: var(--border); }
.o3264 .o3264-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3264in 4s ease-in-out infinite; }
.o3264 .o3264-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3264 .o3264-dot { fill: var(--primary); }
.o3264 .o3264-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3264grow 2.8s ease-in-out infinite alternate; }
.o3264 .o3264-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3264flip 2.4s steps(2, jump-none) infinite; }
.o3264 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3264pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3264draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3264in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3264grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3264flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3264 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Apply k multiplications, each on the smallest value">
        <g transform="translate(110,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3264-c" /><text x="16" y="20" className="o3264-t" textAnchor="middle">4</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3264-c o3264-hot" /><text x="52" y="20" className="o3264-t" textAnchor="middle">1</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3264-c" /><text x="88" y="20" className="o3264-t" textAnchor="middle">3</text></g>
      </svg>
      <figcaption className="ov-cap">Multiply the smallest value k times.</figcaption>
    </figure>
  )
}
