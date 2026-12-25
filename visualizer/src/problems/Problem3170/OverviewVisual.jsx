export default function OverviewVisual() {
  return (
    <figure className="o3170" aria-label="Each star removes the closest letter to its left">
      <style>{`
.o3170 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3170 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3170 .o3170-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3170 .o3170-c { fill: var(--surface2); stroke: var(--border); }
.o3170 .o3170-hot { fill: var(--primary); }
.o3170 .o3170-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3170 .o3170-g { fill: var(--primary); opacity: 0.25; animation: o3170pulse 2.4s ease-in-out infinite; }
.o3170 .o3170-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3170draw 3.2s ease-in-out infinite; }
.o3170 .o3170-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3170 .o3170-sq { fill: var(--surface2); stroke: var(--border); }
.o3170 .o3170-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3170in 4s ease-in-out infinite; }
.o3170 .o3170-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3170 .o3170-dot { fill: var(--primary); }
.o3170 .o3170-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3170grow 2.8s ease-in-out infinite alternate; }
.o3170 .o3170-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3170flip 2.4s steps(2, jump-none) infinite; }
.o3170 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3170pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3170draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3170in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3170grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3170flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3170 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Each star removes the closest letter to its left">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3170-c" /><text x="16" y="20" className="o3170-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3170-c" /><text x="52" y="20" className="o3170-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3170-c o3170-hot" /><text x="88" y="20" className="o3170-t" textAnchor="middle">*</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3170-c" /><text x="124" y="20" className="o3170-t" textAnchor="middle">c</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3170-c o3170-hot" /><text x="160" y="20" className="o3170-t" textAnchor="middle">*</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3170-c" /><text x="196" y="20" className="o3170-t" textAnchor="middle">d</text></g>
      </svg>
      <figcaption className="ov-cap">Each star deletes the nearest letter to its left.</figcaption>
    </figure>
  )
}
