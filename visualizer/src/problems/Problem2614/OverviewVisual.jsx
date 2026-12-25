const css = `
.ov2614 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2614 svg { width: 100%; max-width: 420px; height: auto; }
.ov2614 .box { fill: var(--surface2); stroke: var(--border); }
.ov2614 .hi { fill: var(--primary); opacity: 0.35; }
.ov2614 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2614 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2614 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2614-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2614-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2614 .move { animation: ov2614-a 4s ease-in-out infinite; }
.ov2614 .pulse { animation: ov2614-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2614 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2614" role="img" aria-label="Square matrix with diagonals highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2].map(r=>[0,1,2].map(c=><rect key={r+"-"+c} className={r===c||r+c===2?"hi":"box"} x={80+c*48} y={14+r*34} width="40" height="28" rx="4" />))}
        <text className="pulse dim" x="160" y="124">check the two diagonals for primes</text>
      </svg>
      <p className="cap">Find the largest prime on either diagonal of a square matrix</p>
    </div>
  )
}
