export default function OverviewVisual() {
  return (
    <figure className="o3084" aria-label="Marked letters are the valid start and end points of substrings">
      <style>{`
.o3084 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3084 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3084 .o3084-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3084 .o3084-c { fill: var(--surface2); stroke: var(--border); }
.o3084 .o3084-hot { fill: var(--primary); }
.o3084 .o3084-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3084 .o3084-g { fill: var(--primary); opacity: 0.25; animation: o3084pulse 2.4s ease-in-out infinite; }
.o3084 .o3084-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3084draw 3.2s ease-in-out infinite; }
.o3084 .o3084-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3084 .o3084-sq { fill: var(--surface2); stroke: var(--border); }
.o3084 .o3084-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3084in 4s ease-in-out infinite; }
.o3084 .o3084-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3084 .o3084-dot { fill: var(--primary); }
.o3084 .o3084-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3084grow 2.8s ease-in-out infinite alternate; }
.o3084 .o3084-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3084flip 2.4s steps(2, jump-none) infinite; }
.o3084 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3084pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3084draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3084in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3084grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3084flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3084 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Marked letters are the valid start and end points of substrings">
        <g transform="translate(40,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3084-c o3084-hot" /><text x="16" y="20" className="o3084-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3084-c" /><text x="52" y="20" className="o3084-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3084-c o3084-hot" /><text x="88" y="20" className="o3084-t" textAnchor="middle">a</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3084-c" /><text x="124" y="20" className="o3084-t" textAnchor="middle">c</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3084-c o3084-hot" /><text x="160" y="20" className="o3084-t" textAnchor="middle">a</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3084-c" /><text x="196" y="20" className="o3084-t" textAnchor="middle">b</text><rect x="216" y="0" width="32" height="30" rx="5" className="o3084-c o3084-hot" /><text x="232" y="20" className="o3084-t" textAnchor="middle">a</text></g>
      </svg>
      <figcaption className="ov-cap">Pick the same letter as both start and end, and count the pairs.</figcaption>
    </figure>
  )
}
