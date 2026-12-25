export default function OverviewVisual() {
  return (
    <figure className="o3261" aria-label="Queries counting valid substrings in each range">
      <style>{`
.o3261 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3261 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3261 .o3261-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3261 .o3261-c { fill: var(--surface2); stroke: var(--border); }
.o3261 .o3261-hot { fill: var(--primary); }
.o3261 .o3261-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3261 .o3261-g { fill: var(--primary); opacity: 0.25; animation: o3261pulse 2.4s ease-in-out infinite; }
.o3261 .o3261-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3261draw 3.2s ease-in-out infinite; }
.o3261 .o3261-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3261 .o3261-sq { fill: var(--surface2); stroke: var(--border); }
.o3261 .o3261-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3261in 4s ease-in-out infinite; }
.o3261 .o3261-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3261 .o3261-dot { fill: var(--primary); }
.o3261 .o3261-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3261grow 2.8s ease-in-out infinite alternate; }
.o3261 .o3261-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3261flip 2.4s steps(2, jump-none) infinite; }
.o3261 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3261pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3261draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3261in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3261grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3261flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3261k1 { from { transform: translateX(0px); } to { transform: translateX(72px); } }
@media (prefers-reduced-motion: reduce) { .o3261 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Queries counting valid substrings in each range">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3261-c" /><text x="16" y="20" className="o3261-t" textAnchor="middle">1</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3261-c" /><text x="52" y="20" className="o3261-t" textAnchor="middle">0</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3261-c" /><text x="88" y="20" className="o3261-t" textAnchor="middle">1</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3261-c" /><text x="124" y="20" className="o3261-t" textAnchor="middle">1</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3261-c" /><text x="160" y="20" className="o3261-t" textAnchor="middle">0</text><rect x="-3" y="-4" width="110" height="38" rx="7" className="o3261-win" style={{animation:"o3261k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Count valid substrings inside each query range.</figcaption>
    </figure>
  )
}
