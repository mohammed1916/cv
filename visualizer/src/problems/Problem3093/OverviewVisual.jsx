export default function OverviewVisual() {
  return (
    <figure className="o3093" aria-label="Each query finds the word sharing the longest ending">
      <style>{`
.o3093 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3093 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3093 .o3093-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3093 .o3093-c { fill: var(--surface2); stroke: var(--border); }
.o3093 .o3093-hot { fill: var(--primary); }
.o3093 .o3093-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3093 .o3093-g { fill: var(--primary); opacity: 0.25; animation: o3093pulse 2.4s ease-in-out infinite; }
.o3093 .o3093-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3093draw 3.2s ease-in-out infinite; }
.o3093 .o3093-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3093 .o3093-sq { fill: var(--surface2); stroke: var(--border); }
.o3093 .o3093-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3093in 4s ease-in-out infinite; }
.o3093 .o3093-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3093 .o3093-dot { fill: var(--primary); }
.o3093 .o3093-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3093grow 2.8s ease-in-out infinite alternate; }
.o3093 .o3093-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3093flip 2.4s steps(2, jump-none) infinite; }
.o3093 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3093pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3093draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3093in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3093grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3093flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3093 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Each query finds the word sharing the longest ending">
        <g transform="translate(40,20)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3093-c" /><text x="16" y="20" className="o3093-t" textAnchor="middle">r</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3093-c" /><text x="52" y="20" className="o3093-t" textAnchor="middle">u</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3093-c" /><text x="88" y="20" className="o3093-t" textAnchor="middle">n</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3093-c" /><text x="124" y="20" className="o3093-t" textAnchor="middle">n</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3093-c o3093-hot" /><text x="160" y="20" className="o3093-t" textAnchor="middle">i</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3093-c o3093-hot" /><text x="196" y="20" className="o3093-t" textAnchor="middle">n</text><rect x="216" y="0" width="32" height="30" rx="5" className="o3093-c o3093-hot" /><text x="232" y="20" className="o3093-t" textAnchor="middle">g</text></g>
        <g transform="translate(120,75)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3093-c" /><text x="16" y="20" className="o3093-t" textAnchor="middle">s</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3093-c o3093-hot" /><text x="52" y="20" className="o3093-t" textAnchor="middle">i</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3093-c o3093-hot" /><text x="88" y="20" className="o3093-t" textAnchor="middle">n</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3093-c o3093-hot" /><text x="124" y="20" className="o3093-t" textAnchor="middle">g</text></g>
      </svg>
      <figcaption className="ov-cap">Match each query to the longest shared ending.</figcaption>
    </figure>
  )
}
