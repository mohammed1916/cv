export default function OverviewVisual() {
  return (
    <figure className="o3125" aria-label="The largest value not above n whose range AND is zero">
      <style>{`
.o3125 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3125 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3125 .o3125-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3125 .o3125-c { fill: var(--surface2); stroke: var(--border); }
.o3125 .o3125-hot { fill: var(--primary); }
.o3125 .o3125-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3125 .o3125-g { fill: var(--primary); opacity: 0.25; animation: o3125pulse 2.4s ease-in-out infinite; }
.o3125 .o3125-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3125draw 3.2s ease-in-out infinite; }
.o3125 .o3125-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3125 .o3125-sq { fill: var(--surface2); stroke: var(--border); }
.o3125 .o3125-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3125in 4s ease-in-out infinite; }
.o3125 .o3125-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3125 .o3125-dot { fill: var(--primary); }
.o3125 .o3125-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3125grow 2.8s ease-in-out infinite alternate; }
.o3125 .o3125-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3125flip 2.4s steps(2, jump-none) infinite; }
.o3125 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3125pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3125draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3125in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3125grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3125flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }

@media (prefers-reduced-motion: reduce) { .o3125 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="The largest value not above n whose range AND is zero">
        <g transform="translate(150,50)"><text x="0" y="0" className="o3125-bit" textAnchor="middle" style={{animationDelay:"0.0s"}}>1</text><text x="22" y="0" className="o3125-bit" textAnchor="middle" style={{animationDelay:"0.4s"}}>0</text><text x="44" y="0" className="o3125-bit" textAnchor="middle" style={{animationDelay:"0.8s"}}>1</text><text x="66" y="0" className="o3125-bit" textAnchor="middle" style={{animationDelay:"1.2s"}}>1</text></g>
      </svg>
      <figcaption className="ov-cap">Find the largest number not above n that clears the range.</figcaption>
    </figure>
  )
}
