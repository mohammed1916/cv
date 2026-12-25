export default function OverviewVisual() {
  return (
    <figure className="o3184" aria-label="Pairs of hours whose sum is a multiple of 24">
      <style>{`
.o3184 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3184 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3184 .o3184-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3184 .o3184-c { fill: var(--surface2); stroke: var(--border); }
.o3184 .o3184-hot { fill: var(--primary); }
.o3184 .o3184-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3184 .o3184-g { fill: var(--primary); opacity: 0.25; animation: o3184pulse 2.4s ease-in-out infinite; }
.o3184 .o3184-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3184draw 3.2s ease-in-out infinite; }
.o3184 .o3184-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3184 .o3184-sq { fill: var(--surface2); stroke: var(--border); }
.o3184 .o3184-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3184in 4s ease-in-out infinite; }
.o3184 .o3184-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3184 .o3184-dot { fill: var(--primary); }
.o3184 .o3184-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3184grow 2.8s ease-in-out infinite alternate; }
.o3184 .o3184-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3184flip 2.4s steps(2, jump-none) infinite; }
.o3184 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3184pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3184draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3184in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3184grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3184flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3184 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Pairs of hours whose sum is a multiple of 24">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3184-c o3184-hot" /><text x="16" y="20" className="o3184-t" textAnchor="middle">3</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3184-c o3184-hot" /><text x="52" y="20" className="o3184-t" textAnchor="middle">21</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3184-c" /><text x="88" y="20" className="o3184-t" textAnchor="middle">9</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3184-c" /><text x="124" y="20" className="o3184-t" textAnchor="middle">15</text></g>
      </svg>
      <figcaption className="ov-cap">Count pairs of hours that add to a multiple of 24.</figcaption>
    </figure>
  )
}
