export default function OverviewVisual() {
  return (
    <figure className="o3101" aria-label="Neighbouring values must alternate between 0 and 1 inside a subarray">
      <style>{`
.o3101 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3101 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3101 .o3101-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3101 .o3101-c { fill: var(--surface2); stroke: var(--border); }
.o3101 .o3101-hot { fill: var(--primary); }
.o3101 .o3101-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3101 .o3101-g { fill: var(--primary); opacity: 0.25; animation: o3101pulse 2.4s ease-in-out infinite; }
.o3101 .o3101-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3101draw 3.2s ease-in-out infinite; }
.o3101 .o3101-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3101 .o3101-sq { fill: var(--surface2); stroke: var(--border); }
.o3101 .o3101-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3101in 4s ease-in-out infinite; }
.o3101 .o3101-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3101 .o3101-dot { fill: var(--primary); }
.o3101 .o3101-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3101grow 2.8s ease-in-out infinite alternate; }
.o3101 .o3101-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3101flip 2.4s steps(2, jump-none) infinite; }
.o3101 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3101pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3101draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3101in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3101grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3101flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3101k1 { from { transform: translateX(0px); } to { transform: translateX(144px); } }
@media (prefers-reduced-motion: reduce) { .o3101 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Neighbouring values must alternate between 0 and 1 inside a subarray">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3101-c" /><text x="16" y="20" className="o3101-t" textAnchor="middle">0</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3101-c" /><text x="52" y="20" className="o3101-t" textAnchor="middle">1</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3101-c" /><text x="88" y="20" className="o3101-t" textAnchor="middle">0</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3101-c" /><text x="124" y="20" className="o3101-t" textAnchor="middle">1</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3101-c" /><text x="160" y="20" className="o3101-t" textAnchor="middle">1</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3101-c" /><text x="196" y="20" className="o3101-t" textAnchor="middle">0</text><rect x="-3" y="-4" width="74" height="38" rx="7" className="o3101-win" style={{animation:"o3101k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Count the stretches whose neighbours alternate between 0 and 1.</figcaption>
    </figure>
  )
}
