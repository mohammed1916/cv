export default function OverviewVisual() {
  return (
    <figure className="o3227" aria-label="Game where a move removes a substring with an odd number of vowels">
      <style>{`
.o3227 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3227 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3227 .o3227-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3227 .o3227-c { fill: var(--surface2); stroke: var(--border); }
.o3227 .o3227-hot { fill: var(--primary); }
.o3227 .o3227-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3227 .o3227-g { fill: var(--primary); opacity: 0.25; animation: o3227pulse 2.4s ease-in-out infinite; }
.o3227 .o3227-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3227draw 3.2s ease-in-out infinite; }
.o3227 .o3227-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3227 .o3227-sq { fill: var(--surface2); stroke: var(--border); }
.o3227 .o3227-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3227in 4s ease-in-out infinite; }
.o3227 .o3227-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3227 .o3227-dot { fill: var(--primary); }
.o3227 .o3227-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3227grow 2.8s ease-in-out infinite alternate; }
.o3227 .o3227-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3227flip 2.4s steps(2, jump-none) infinite; }
.o3227 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3227pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3227draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3227in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3227grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3227flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3227 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Game where a move removes a substring with an odd number of vowels">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3227-c o3227-hot" /><text x="16" y="20" className="o3227-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3227-c o3227-hot" /><text x="52" y="20" className="o3227-t" textAnchor="middle">e</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3227-c" /><text x="88" y="20" className="o3227-t" textAnchor="middle">b</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3227-c" /><text x="124" y="20" className="o3227-t" textAnchor="middle">c</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3227-c" /><text x="160" y="20" className="o3227-t" textAnchor="middle">d</text></g>
      </svg>
      <figcaption className="ov-cap">Decide the winner of the vowel-removal game.</figcaption>
    </figure>
  )
}
