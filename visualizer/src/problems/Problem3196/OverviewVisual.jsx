export default function OverviewVisual() {
  return (
    <figure className="o3196" aria-label="Split an array to maximise alternating sums, each piece starting with plus">
      <style>{`
.o3196 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3196 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3196 .o3196-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3196 .o3196-c { fill: var(--surface2); stroke: var(--border); }
.o3196 .o3196-hot { fill: var(--primary); }
.o3196 .o3196-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3196 .o3196-g { fill: var(--primary); opacity: 0.25; animation: o3196pulse 2.4s ease-in-out infinite; }
.o3196 .o3196-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3196draw 3.2s ease-in-out infinite; }
.o3196 .o3196-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3196 .o3196-sq { fill: var(--surface2); stroke: var(--border); }
.o3196 .o3196-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3196in 4s ease-in-out infinite; }
.o3196 .o3196-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3196 .o3196-dot { fill: var(--primary); }
.o3196 .o3196-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3196grow 2.8s ease-in-out infinite alternate; }
.o3196 .o3196-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3196flip 2.4s steps(2, jump-none) infinite; }
.o3196 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3196pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3196draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3196in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3196grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3196flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3196 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Split an array to maximise alternating sums, each piece starting with plus">
        <g transform="translate(80,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3196-c o3196-hot" /><text x="16" y="20" className="o3196-t" textAnchor="middle">3</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3196-c" /><text x="52" y="20" className="o3196-t" textAnchor="middle">1</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3196-c o3196-hot" /><text x="88" y="20" className="o3196-t" textAnchor="middle">4</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3196-c" /><text x="124" y="20" className="o3196-t" textAnchor="middle">2</text></g>
      </svg>
      <figcaption className="ov-cap">Split the array to maximise alternating sums.</figcaption>
    </figure>
  )
}
