export default function OverviewVisual() {
  return (
    <figure className="o3143" aria-label="Points that fit strictly inside an axis-aligned square at the origin">
      <style>{`
.o3143 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3143 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3143 .o3143-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3143 .o3143-c { fill: var(--surface2); stroke: var(--border); }
.o3143 .o3143-hot { fill: var(--primary); }
.o3143 .o3143-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3143 .o3143-g { fill: var(--primary); opacity: 0.25; animation: o3143pulse 2.4s ease-in-out infinite; }
.o3143 .o3143-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3143draw 3.2s ease-in-out infinite; }
.o3143 .o3143-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3143 .o3143-sq { fill: var(--surface2); stroke: var(--border); }
.o3143 .o3143-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3143in 4s ease-in-out infinite; }
.o3143 .o3143-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3143 .o3143-dot { fill: var(--primary); }
.o3143 .o3143-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3143grow 2.8s ease-in-out infinite alternate; }
.o3143 .o3143-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3143flip 2.4s steps(2, jump-none) infinite; }
.o3143 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3143pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3143draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3143in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3143grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3143flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3143 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Points that fit strictly inside an axis-aligned square at the origin">
        <g transform="translate(40,30)"><circle cx="120" cy="40" r="15" className="o3143-nd" /><text x="120" y="44" className="o3143-t" textAnchor="middle">a</text><circle cx="200" cy="70" r="15" className="o3143-nd" /><text x="200" y="74" className="o3143-t" textAnchor="middle">b</text><circle cx="280" cy="30" r="15" className="o3143-nd" /><text x="280" y="34" className="o3143-t" textAnchor="middle">c</text></g>
      </svg>
      <figcaption className="ov-cap">Pick a square centred at the origin and count the points inside it.</figcaption>
    </figure>
  )
}
