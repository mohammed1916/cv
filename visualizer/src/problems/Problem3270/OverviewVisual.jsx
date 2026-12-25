export default function OverviewVisual() {
  return (
    <figure className="o3270" aria-label="Merge three numbers digit by digit, keeping the smallest digit">
      <style>{`
.o3270 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3270 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3270 .o3270-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3270 .o3270-c { fill: var(--surface2); stroke: var(--border); }
.o3270 .o3270-hot { fill: var(--primary); }
.o3270 .o3270-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3270 .o3270-g { fill: var(--primary); opacity: 0.25; animation: o3270pulse 2.4s ease-in-out infinite; }
.o3270 .o3270-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3270draw 3.2s ease-in-out infinite; }
.o3270 .o3270-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3270 .o3270-sq { fill: var(--surface2); stroke: var(--border); }
.o3270 .o3270-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3270in 4s ease-in-out infinite; }
.o3270 .o3270-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3270 .o3270-dot { fill: var(--primary); }
.o3270 .o3270-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3270grow 2.8s ease-in-out infinite alternate; }
.o3270 .o3270-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3270flip 2.4s steps(2, jump-none) infinite; }
.o3270 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3270pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3270draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3270in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3270grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3270flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3270 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Merge three numbers digit by digit, keeping the smallest digit">
        <g transform="translate(80,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="16" y="20" className="o3270-t" textAnchor="middle">3</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="52" y="20" className="o3270-t" textAnchor="middle">7</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="88" y="20" className="o3270-t" textAnchor="middle">2</text></g>
        <g transform="translate(80,80)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="16" y="20" className="o3270-t" textAnchor="middle">5</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="52" y="20" className="o3270-t" textAnchor="middle">1</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="88" y="20" className="o3270-t" textAnchor="middle">8</text></g>
        <g transform="translate(80,130)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="16" y="20" className="o3270-t" textAnchor="middle">2</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="52" y="20" className="o3270-t" textAnchor="middle">4</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3270-c" /><text x="88" y="20" className="o3270-t" textAnchor="middle">6</text></g>
      </svg>
      <figcaption className="ov-cap">Keep the smallest digit at each position.</figcaption>
    </figure>
  )
}
