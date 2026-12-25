export default function OverviewVisual() {
  return (
    <figure className="o3117" aria-label="Cut into pieces whose AND matches, keeping the last values low">
      <style>{`
.o3117 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3117 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3117 .o3117-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3117 .o3117-c { fill: var(--surface2); stroke: var(--border); }
.o3117 .o3117-hot { fill: var(--primary); }
.o3117 .o3117-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3117 .o3117-g { fill: var(--primary); opacity: 0.25; animation: o3117pulse 2.4s ease-in-out infinite; }
.o3117 .o3117-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3117draw 3.2s ease-in-out infinite; }
.o3117 .o3117-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3117 .o3117-sq { fill: var(--surface2); stroke: var(--border); }
.o3117 .o3117-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3117in 4s ease-in-out infinite; }
.o3117 .o3117-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3117 .o3117-dot { fill: var(--primary); }
.o3117 .o3117-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3117grow 2.8s ease-in-out infinite alternate; }
.o3117 .o3117-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3117flip 2.4s steps(2, jump-none) infinite; }
.o3117 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3117pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3117draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3117in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3117grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3117flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3117k1 { from { transform: translateX(0px); } to { transform: translateX(108px); } }
@media (prefers-reduced-motion: reduce) { .o3117 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Cut into pieces whose AND matches, keeping the last values low">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3117-c" /><text x="16" y="20" className="o3117-t" textAnchor="middle">7</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3117-c" /><text x="52" y="20" className="o3117-t" textAnchor="middle">3</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3117-c" /><text x="88" y="20" className="o3117-t" textAnchor="middle">5</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3117-c" /><text x="124" y="20" className="o3117-t" textAnchor="middle">6</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3117-c" /><text x="160" y="20" className="o3117-t" textAnchor="middle">2</text><rect x="-3" y="-4" width="74" height="38" rx="7" className="o3117-win" style={{animation:"o3117k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Cut the array so each piece ANDs to its target.</figcaption>
    </figure>
  )
}
