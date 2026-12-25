export default function OverviewVisual() {
  return (
    <figure className="o3210" aria-label="Shift each letter forward by k in a cyclic alphabet">
      <style>{`
.o3210 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3210 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3210 .o3210-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3210 .o3210-c { fill: var(--surface2); stroke: var(--border); }
.o3210 .o3210-hot { fill: var(--primary); }
.o3210 .o3210-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3210 .o3210-g { fill: var(--primary); opacity: 0.25; animation: o3210pulse 2.4s ease-in-out infinite; }
.o3210 .o3210-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3210draw 3.2s ease-in-out infinite; }
.o3210 .o3210-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3210 .o3210-sq { fill: var(--surface2); stroke: var(--border); }
.o3210 .o3210-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3210in 4s ease-in-out infinite; }
.o3210 .o3210-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3210 .o3210-dot { fill: var(--primary); }
.o3210 .o3210-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3210grow 2.8s ease-in-out infinite alternate; }
.o3210 .o3210-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3210flip 2.4s steps(2, jump-none) infinite; }
.o3210 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3210pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3210draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3210in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3210grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3210flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3210 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Shift each letter forward by k in a cyclic alphabet">
        <g transform="translate(110,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3210-c" /><text x="16" y="20" className="o3210-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3210-c" /><text x="52" y="20" className="o3210-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3210-c" /><text x="88" y="20" className="o3210-t" textAnchor="middle">c</text></g>
        <g transform="translate(110,90)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3210-c" /><text x="16" y="20" className="o3210-t" textAnchor="middle">d</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3210-c" /><text x="52" y="20" className="o3210-t" textAnchor="middle">e</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3210-c" /><text x="88" y="20" className="o3210-t" textAnchor="middle">f</text></g>
      </svg>
      <figcaption className="ov-cap">Shift each letter forward by k in a cycle.</figcaption>
    </figure>
  )
}
