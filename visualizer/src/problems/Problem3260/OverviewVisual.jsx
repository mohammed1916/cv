export default function OverviewVisual() {
  return (
    <figure className="o3260" aria-label="Largest n-digit palindrome with no leading zero divisible by k">
      <style>{`
.o3260 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3260 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3260 .o3260-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3260 .o3260-c { fill: var(--surface2); stroke: var(--border); }
.o3260 .o3260-hot { fill: var(--primary); }
.o3260 .o3260-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3260 .o3260-g { fill: var(--primary); opacity: 0.25; animation: o3260pulse 2.4s ease-in-out infinite; }
.o3260 .o3260-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3260draw 3.2s ease-in-out infinite; }
.o3260 .o3260-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3260 .o3260-sq { fill: var(--surface2); stroke: var(--border); }
.o3260 .o3260-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3260in 4s ease-in-out infinite; }
.o3260 .o3260-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3260 .o3260-dot { fill: var(--primary); }
.o3260 .o3260-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3260grow 2.8s ease-in-out infinite alternate; }
.o3260 .o3260-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3260flip 2.4s steps(2, jump-none) infinite; }
.o3260 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3260pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3260draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3260in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3260grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3260flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3260 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Largest n-digit palindrome with no leading zero divisible by k">
        <g transform="translate(90,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3260-c o3260-hot" /><text x="16" y="20" className="o3260-t" textAnchor="middle">9</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3260-c" /><text x="52" y="20" className="o3260-t" textAnchor="middle">2</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3260-c" /><text x="88" y="20" className="o3260-t" textAnchor="middle">2</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3260-c o3260-hot" /><text x="124" y="20" className="o3260-t" textAnchor="middle">9</text></g>
      </svg>
      <figcaption className="ov-cap">Build the largest palindrome that k divides.</figcaption>
    </figure>
  )
}
