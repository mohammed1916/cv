export default function OverviewVisual() {
  return (
    <figure className="o3223" aria-label="Remove a character with its nearest equal neighbours until it cannot shrink">
      <style>{`
.o3223 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3223 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3223 .o3223-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3223 .o3223-c { fill: var(--surface2); stroke: var(--border); }
.o3223 .o3223-hot { fill: var(--primary); }
.o3223 .o3223-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3223 .o3223-g { fill: var(--primary); opacity: 0.25; animation: o3223pulse 2.4s ease-in-out infinite; }
.o3223 .o3223-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3223draw 3.2s ease-in-out infinite; }
.o3223 .o3223-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3223 .o3223-sq { fill: var(--surface2); stroke: var(--border); }
.o3223 .o3223-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3223in 4s ease-in-out infinite; }
.o3223 .o3223-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3223 .o3223-dot { fill: var(--primary); }
.o3223 .o3223-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3223grow 2.8s ease-in-out infinite alternate; }
.o3223 .o3223-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3223flip 2.4s steps(2, jump-none) infinite; }
.o3223 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3223pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3223draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3223in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3223grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3223flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3223 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Remove a character with its nearest equal neighbours until it cannot shrink">
        <g transform="translate(110,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3223-c" /><text x="16" y="20" className="o3223-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3223-c o3223-hot" /><text x="52" y="20" className="o3223-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3223-c o3223-hot" /><text x="88" y="20" className="o3223-t" textAnchor="middle">b</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3223-c" /><text x="124" y="20" className="o3223-t" textAnchor="middle">a</text></g>
      </svg>
      <figcaption className="ov-cap">Remove matching neighbours until the string is shortest.</figcaption>
    </figure>
  )
}
