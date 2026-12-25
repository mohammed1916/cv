export default function OverviewVisual() {
  return (
    <figure className="o3090" aria-label="Grow a window while every letter appears at most twice">
      <style>{`
.o3090 { margin: 0; display: grid; gap: 6px; justify-items: center; }
.o3090 svg { width: 100%; max-width: 440px; height: auto; overflow: visible; }
.o3090 .o3090-t { fill: var(--text); font: 600 13px system-ui, sans-serif; }
.o3090 .o3090-c { fill: var(--surface2); stroke: var(--border); }
.o3090 .o3090-hot { fill: var(--primary); }
.o3090 .o3090-win { fill: none; stroke: var(--primary); stroke-width: 2.5; }
.o3090 .o3090-g { fill: var(--primary); opacity: 0.25; animation: o3090pulse 2.4s ease-in-out infinite; }
.o3090 .o3090-e { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 1; stroke-dashoffset: 1; animation: o3090draw 3.2s ease-in-out infinite; }
.o3090 .o3090-nd { fill: var(--surface2); stroke: var(--primary); stroke-width: 2; }
.o3090 .o3090-sq { fill: var(--surface2); stroke: var(--border); }
.o3090 .o3090-p { fill: var(--primary); font-size: 20px; opacity: 0; animation: o3090in 4s ease-in-out infinite; }
.o3090 .o3090-box { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
.o3090 .o3090-dot { fill: var(--primary); }
.o3090 .o3090-bar { fill: var(--primary); opacity: 0.8; transform-box: fill-box; transform-origin: bottom; animation: o3090grow 2.8s ease-in-out infinite alternate; }
.o3090 .o3090-bit { fill: var(--text); font: 700 18px ui-monospace, monospace; animation: o3090flip 2.4s steps(2, jump-none) infinite; }
.o3090 .ov-cap { color: var(--text-dim); font-size: 13px; margin: 0; text-align: center; }
@keyframes o3090pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.9; } }
@keyframes o3090draw { 0% { stroke-dashoffset: 1; } 50%, 100% { stroke-dashoffset: 0; } }
@keyframes o3090in { 0%, 15% { opacity: 0; } 30%, 90% { opacity: 1; } 100% { opacity: 0; } }
@keyframes o3090grow { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
@keyframes o3090flip { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes o3090k1 { from { transform: translateX(0px); } to { transform: translateX(108px); } }
@media (prefers-reduced-motion: reduce) { .o3090 * { animation: none !important; } }
`}</style>
      <svg viewBox="0 0 420 150" role="img" aria-label="Grow a window while every letter appears at most twice">
        <g transform="translate(40,40)"><rect x="0" y="0" width="32" height="30" rx="5" className="o3090-c" /><text x="16" y="20" className="o3090-t" textAnchor="middle">a</text><rect x="36" y="0" width="32" height="30" rx="5" className="o3090-c" /><text x="52" y="20" className="o3090-t" textAnchor="middle">b</text><rect x="72" y="0" width="32" height="30" rx="5" className="o3090-c" /><text x="88" y="20" className="o3090-t" textAnchor="middle">b</text><rect x="108" y="0" width="32" height="30" rx="5" className="o3090-c" /><text x="124" y="20" className="o3090-t" textAnchor="middle">c</text><rect x="144" y="0" width="32" height="30" rx="5" className="o3090-c" /><text x="160" y="20" className="o3090-t" textAnchor="middle">c</text><rect x="180" y="0" width="32" height="30" rx="5" className="o3090-c" /><text x="196" y="20" className="o3090-t" textAnchor="middle">c</text><rect x="216" y="0" width="32" height="30" rx="5" className="o3090-c" /><text x="232" y="20" className="o3090-t" textAnchor="middle">d</text><rect x="-3" y="-4" width="146" height="38" rx="7" className="o3090-win" style={{animation:"o3090k1 3.6s ease-in-out infinite alternate"}} /></g>
      </svg>
      <figcaption className="ov-cap">Grow the window while each letter is used at most twice.</figcaption>
    </figure>
  )
}
