export default function OverviewVisual() {
  return (
    <figure className="o3083" aria-label="A window slides over a string and is compared with its reverse elsewhere">
      <style>{`
.o3083 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3083 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3083 .o3083-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3083 .o3083-c { fill: var(--surface2); stroke: var(--border); }
.o3083 .o3083-hot { fill: var(--primary); }
.o3083 .o3083-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3083 .o3083-g { fill: var(--primary); opacity: 0.25; animation: o3083pulse 2.4s ease-in-out infinite; }
.o3083 .o3083-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3083draw 3.2s ease-in-out infinite; }
.o3083 .o3083-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3083 .o3083-sq { fill: var(--surface2); stroke: var(--border); }
.o3083 .o3083-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3083in 4s ease-in-out infinite; }
.o3083 .o3083-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3083 .o3083-dot { fill: var(--primary); }
.o3083 .o3083-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3083grow 2.8s ease-in-out infinite alternate; }
.o3083 .o3083-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3083flip 2.4s steps(2, jump-none) infinite; }
.o3083 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3083pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3083draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3083in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3083grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3083flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3083k1 { from { transform: translateX(0px); } to { transform: translateX(108px); } }
@keyframes o3083k2 { from { transform: translateX(0px); } to { transform: translateX(108px); } }
@media (prefers-reduced-motion: reduce) { .o3083 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="A window slides over a string and is compared with its reverse elsewhere">
        <g transform="translate(60,10)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="16" y="20" className="o3083-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="52" y="20" className="o3083-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="88" y="20" className="o3083-t" textAnchor="middle">c</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="124" y="20" className="o3083-t" textAnchor="middle">d</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="160" y="20" className="o3083-t" textAnchor="middle">e</text><rect x="-3" y="-4" width="74" height="38" rx="7" className="o3083-win" style={{animation:"o3083k1 3.6s ease-in-out infinite alternate"}} /></g>
        <g transform="translate(60,75)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="16" y="20" className="o3083-t" textAnchor="middle">e</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="52" y="20" className="o3083-t" textAnchor="middle">d</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="88" y="20" className="o3083-t" textAnchor="middle">c</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="124" y="20" className="o3083-t" textAnchor="middle">b</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3083-c" /><text x="160" y="20" className="o3083-t" textAnchor="middle">a</text><rect x="-3" y="-4" width="74" height="38" rx="7" className="o3083-win" style={{animation:"o3083k2 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Slide a window, then look for its reverse in the string.</figcaption>
    </figure>
  )
}
