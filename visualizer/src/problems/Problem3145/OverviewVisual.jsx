export default function OverviewVisual() {
  return (
    <figure className="o3145" aria-label="Range products over a big array built from powers of two">
      <style>{`
.o3145 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3145 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3145 .o3145-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3145 .o3145-c { fill: var(--surface2); stroke: var(--border); }
.o3145 .o3145-hot { fill: var(--primary); }
.o3145 .o3145-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3145 .o3145-g { fill: var(--primary); opacity: 0.25; animation: o3145pulse 2.4s ease-in-out infinite; }
.o3145 .o3145-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3145draw 3.2s ease-in-out infinite; }
.o3145 .o3145-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3145 .o3145-sq { fill: var(--surface2); stroke: var(--border); }
.o3145 .o3145-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3145in 4s ease-in-out infinite; }
.o3145 .o3145-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3145 .o3145-dot { fill: var(--primary); }
.o3145 .o3145-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3145grow 2.8s ease-in-out infinite alternate; }
.o3145 .o3145-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3145flip 2.4s steps(2, jump-none) infinite; }
.o3145 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3145pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3145draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3145in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3145grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3145flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3145k1 { from { transform: translateX(0px); } to { transform: translateX(266.0px); } }
@media (prefers-reduced-motion: reduce) { .o3145 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Range products over a big array built from powers of two">
        <g transform="translate(110,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3145-c" /><text x="16" y="20" className="o3145-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3145-c o3145-hot" /><text x="52" y="20" className="o3145-t" textAnchor="middle">2</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3145-c o3145-hot" /><text x="88" y="20" className="o3145-t" textAnchor="middle">4</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3145-c" /><text x="124" y="20" className="o3145-t" textAnchor="middle">8</text></g>
        <g transform="translate(10,100)"><rect x="0" y="0" width="92" height="34" rx="8" className="o3145-box" /><text x="46.0" y="21" className="o3145-t" textAnchor="middle">powers of two</text><line x1="94" y1="17" x2="108" y2="17" className="o3145-e" /><rect x="110" y="0" width="92" height="34" rx="8" className="o3145-box" /><text x="156.0" y="21" className="o3145-t" textAnchor="middle">concatenate</text><line x1="204" y1="17" x2="218" y2="17" className="o3145-e" /><rect x="220" y="0" width="92" height="34" rx="8" className="o3145-box" /><text x="266.0" y="21" className="o3145-t" textAnchor="middle">range product</text><circle cx="0" cy="17" r="6" className="o3145-dot" style={{animation:"o3145k1 3s linear infinite"}} /></g>
      </svg>
      <figcaption className="ov-cap">Multiply a range of powers of two, given many queries.</figcaption>
    </figure>
  )
}
