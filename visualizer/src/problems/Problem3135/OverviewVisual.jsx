export default function OverviewVisual() {
  return (
    <figure className="o3135" aria-label="Trim or extend the two ends until the strings match">
      <style>{`
.o3135 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3135 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3135 .o3135-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3135 .o3135-c { fill: var(--surface2); stroke: var(--border); }
.o3135 .o3135-hot { fill: var(--primary); }
.o3135 .o3135-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3135 .o3135-g { fill: var(--primary); opacity: 0.25; animation: o3135pulse 2.4s ease-in-out infinite; }
.o3135 .o3135-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3135draw 3.2s ease-in-out infinite; }
.o3135 .o3135-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3135 .o3135-sq { fill: var(--surface2); stroke: var(--border); }
.o3135 .o3135-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3135in 4s ease-in-out infinite; }
.o3135 .o3135-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3135 .o3135-dot { fill: var(--primary); }
.o3135 .o3135-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3135grow 2.8s ease-in-out infinite alternate; }
.o3135 .o3135-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3135flip 2.4s steps(2, jump-none) infinite; }
.o3135 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3135pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3135draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3135in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3135grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3135flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3135 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Trim or extend the two ends until the strings match">
        <g transform="translate(110,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3135-c" /><text x="16" y="20" className="o3135-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3135-c" /><text x="52" y="20" className="o3135-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3135-c" /><text x="88" y="20" className="o3135-t" textAnchor="middle">c</text></g>
        <g transform="translate(110,90)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3135-c" /><text x="16" y="20" className="o3135-t" textAnchor="middle">b</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3135-c" /><text x="52" y="20" className="o3135-t" textAnchor="middle">c</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3135-c" /><text x="88" y="20" className="o3135-t" textAnchor="middle">d</text></g>
      </svg>
      <figcaption className="ov-cap">Add or remove letters at the ends until both match.</figcaption>
    </figure>
  )
}
