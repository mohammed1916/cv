export default function OverviewVisual() {
  return (
    <figure className="o3106" aria-label="Change letters within a shared cyclic budget to get the smallest string">
      <style>{`
.o3106 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3106 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3106 .o3106-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3106 .o3106-c { fill: var(--surface2); stroke: var(--border); }
.o3106 .o3106-hot { fill: var(--primary); }
.o3106 .o3106-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3106 .o3106-g { fill: var(--primary); opacity: 0.25; animation: o3106pulse 2.4s ease-in-out infinite; }
.o3106 .o3106-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3106draw 3.2s ease-in-out infinite; }
.o3106 .o3106-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3106 .o3106-sq { fill: var(--surface2); stroke: var(--border); }
.o3106 .o3106-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3106in 4s ease-in-out infinite; }
.o3106 .o3106-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3106 .o3106-dot { fill: var(--primary); }
.o3106 .o3106-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3106grow 2.8s ease-in-out infinite alternate; }
.o3106 .o3106-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3106flip 2.4s steps(2, jump-none) infinite; }
.o3106 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3106pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3106draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3106in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3106grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3106flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3106k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3106 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Change letters within a shared cyclic budget to get the smallest string">
        <g transform="translate(100,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3106-c o3106-hot" /><text x="16" y="20" className="o3106-t" textAnchor="middle">z</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3106-c" /><text x="52" y="20" className="o3106-t" textAnchor="middle">a</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3106-c" /><text x="88" y="20" className="o3106-t" textAnchor="middle">b</text></g>
        <g transform="translate(10,90)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3106-box" /><text x="46.0" y="21" className="o3106-t" textAnchor="middle">change letter</text><line x1="94" y1="17" x2="108" y2="17" className="o3106-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3106-box" /><text x="156.0" y="21" className="o3106-t" textAnchor="middle">cyclic cost</text><line x1="204" y1="17" x2="218" y2="17" className="o3106-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3106-box" /><text x="266.0" y="21" className="o3106-t" textAnchor="middle">shared budget</text><circle cx="0" cy="17" r="6" className="o3106-dot" style={{animation:"o3106k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Spend the shared budget to make the string as small as possible.</figcaption>
    </figure>
  )
}
