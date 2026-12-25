const css = `
.ov2527 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2527 svg { width: 100%; max-width: 420px; height: auto; }
.ov2527 .box { fill: var(--surface2); stroke: var(--border); }
.ov2527 .hi { fill: var(--primary); opacity: 0.35; }
.ov2527 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2527 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2527 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2527-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2527-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2527 .move { animation: ov2527-a 4s ease-in-out infinite; }
.ov2527 .pulse { animation: ov2527-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2527 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2527" role="img" aria-label="Small array with xor combinations shown">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,4].map((v,i)=><g key={i}><rect className="box" x={100+i*80} y="28" width="60" height="36" rx="6" /><text x={130+i*80} y="46">{v}</text></g>)}
        <text className="pulse" x="160" y="90">xor the combined values</text>
        <text className="dim" x="160" y="116">beauty = xor over all index triples</text>
      </svg>
      <p className="cap">Compute the xor-beauty of an array from triple sums</p>
    </div>
  )
}
