export default function OverviewVisual() {
  return (
    <figure className="o3138" aria-label="The shortest block whose anagram copies tile the whole string">
      <style>{`
.o3138 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3138 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3138 .o3138-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3138 .o3138-c { fill: var(--surface2); stroke: var(--border); }
.o3138 .o3138-hot { fill: var(--primary); }
.o3138 .o3138-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3138 .o3138-g { fill: var(--primary); opacity: 0.25; animation: o3138pulse 2.4s ease-in-out infinite; }
.o3138 .o3138-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3138draw 3.2s ease-in-out infinite; }
.o3138 .o3138-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3138 .o3138-sq { fill: var(--surface2); stroke: var(--border); }
.o3138 .o3138-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3138in 4s ease-in-out infinite; }
.o3138 .o3138-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3138 .o3138-dot { fill: var(--primary); }
.o3138 .o3138-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3138grow 2.8s ease-in-out infinite alternate; }
.o3138 .o3138-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3138flip 2.4s steps(2, jump-none) infinite; }
.o3138 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3138pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3138draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3138in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3138grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3138flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3138k1 { from { transform: translateX(0px); } to { transform: translateX(144px); } }
@media (prefers-reduced-motion: reduce) { .o3138 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="The shortest block whose anagram copies tile the whole string">
        <g transform="translate(40,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3138-c" /><text x="16" y="20" className="o3138-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3138-c" /><text x="52" y="20" className="o3138-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3138-c" /><text x="88" y="20" className="o3138-t" textAnchor="middle">b</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3138-c" /><text x="124" y="20" className="o3138-t" textAnchor="middle">a</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3138-c" /><text x="160" y="20" className="o3138-t" textAnchor="middle">a</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3138-c" /><text x="196" y="20" className="o3138-t" textAnchor="middle">b</text><rect x="-3" y="-4" width="74" height="38" rx="7" className="o3138-win" style={{animation:"o3138k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Find the shortest block whose anagram copies tile the string.</figcaption>
    </figure>
  )
}
