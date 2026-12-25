export default function OverviewVisual() {
  return (
    <figure className="o3162" aria-label="Good pairs: one value divides the other times k">
      <style>{`
.o3162 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3162 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3162 .o3162-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3162 .o3162-c { fill: var(--surface2); stroke: var(--border); }
.o3162 .o3162-hot { fill: var(--primary); }
.o3162 .o3162-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3162 .o3162-g { fill: var(--primary); opacity: 0.25; animation: o3162pulse 2.4s ease-in-out infinite; }
.o3162 .o3162-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3162draw 3.2s ease-in-out infinite; }
.o3162 .o3162-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3162 .o3162-sq { fill: var(--surface2); stroke: var(--border); }
.o3162 .o3162-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3162in 4s ease-in-out infinite; }
.o3162 .o3162-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3162 .o3162-dot { fill: var(--primary); }
.o3162 .o3162-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3162grow 2.8s ease-in-out infinite alternate; }
.o3162 .o3162-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3162flip 2.4s steps(2, jump-none) infinite; }
.o3162 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3162pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3162draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3162in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3162grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3162flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3162 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Good pairs: one value divides the other times k">
        <g transform="translate(110,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3162-c" /><text x="16" y="20" className="o3162-t" textAnchor="middle">3</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3162-c" /><text x="52" y="20" className="o3162-t" textAnchor="middle">6</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3162-c" /><text x="88" y="20" className="o3162-t" textAnchor="middle">8</text></g>
        <g transform="translate(150,90)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3162-c" /><text x="16" y="20" className="o3162-t" textAnchor="middle">2</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3162-c" /><text x="52" y="20" className="o3162-t" textAnchor="middle">4</text></g>
      </svg>
      <figcaption className="ov-cap">Count pairs where one value divides the other times k.</figcaption>
    </figure>
  )
}
