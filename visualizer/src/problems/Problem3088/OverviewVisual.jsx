export default function OverviewVisual() {
  return (
    <figure className="o3088" aria-label="Mirrored positions must never hold equal letters after rearranging">
      <style>{`
.o3088 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3088 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3088 .o3088-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3088 .o3088-c { fill: var(--surface2); stroke: var(--border); }
.o3088 .o3088-hot { fill: var(--primary); }
.o3088 .o3088-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3088 .o3088-g { fill: var(--primary); opacity: 0.25; animation: o3088pulse 2.4s ease-in-out infinite; }
.o3088 .o3088-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3088draw 3.2s ease-in-out infinite; }
.o3088 .o3088-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3088 .o3088-sq { fill: var(--surface2); stroke: var(--border); }
.o3088 .o3088-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3088in 4s ease-in-out infinite; }
.o3088 .o3088-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3088 .o3088-dot { fill: var(--primary); }
.o3088 .o3088-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3088grow 2.8s ease-in-out infinite alternate; }
.o3088 .o3088-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3088flip 2.4s steps(2, jump-none) infinite; }
.o3088 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3088pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3088draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3088in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3088grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3088flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3088 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Mirrored positions must never hold equal letters after rearranging">
        <g transform="translate(60,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3088-c o3088-hot" /><text x="16" y="20" className="o3088-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3088-c" /><text x="52" y="20" className="o3088-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3088-c" /><text x="88" y="20" className="o3088-t" textAnchor="middle">c</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3088-c" /><text x="124" y="20" className="o3088-t" textAnchor="middle">b</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3088-c o3088-hot" /><text x="160" y="20" className="o3088-t" textAnchor="middle">a</text></g>
      </svg>
      <figcaption className="ov-cap">Rearrange so that no mirrored pair matches.</figcaption>
    </figure>
  )
}
