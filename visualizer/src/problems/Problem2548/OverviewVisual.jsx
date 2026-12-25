const css = `
.ov2548 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2548 svg { width: 100%; max-width: 420px; height: auto; }
.ov2548 .box { fill: var(--surface2); stroke: var(--border); }
.ov2548 .hi { fill: var(--primary); opacity: 0.35; }
.ov2548 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2548 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2548 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2548-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2548-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2548 .move { animation: ov2548-a 4s ease-in-out infinite; }
.ov2548 .pulse { animation: ov2548-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2548 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2548" role="img" aria-label="Items with price and weight filling a bag">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[60,2],[90,3],[120,5]].map(([p,w],i)=><g key={i}><rect className="hi" x={24+i*96} y={100-p/2} width="84" height={p/2} rx="4" /><text x={66+i*96} y="114">{"$"+p+" / "+w}</text></g>)}
        <text className="pulse dim" x="160" y="18">best price per weight first</text>
      </svg>
      <p className="cap">Fill a bag with fractions of items for the best total price</p>
    </div>
  )
}
