const css = `
.ov2517 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2517 svg { width: 100%; max-width: 420px; height: auto; }
.ov2517 .box { fill: var(--surface2); stroke: var(--border); }
.ov2517 .hi { fill: var(--primary); opacity: 0.35; }
.ov2517 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2517 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2517 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2517-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2517-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2517 .move { animation: ov2517-a 4s ease-in-out infinite; }
.ov2517 .pulse { animation: ov2517-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2517 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2517" role="img" aria-label="Price line with k picks spaced apart">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="20" y1="66" x2="300" y2="66" stroke="var(--border)" strokeWidth="2" />
        {[20,90,160,230,300].map((x,i)=><g key={i}><circle cx={x} cy="66" r="12" className={i%2?"box":"hi"} /><text x={x} y="66">{[1,4,7,11,15][i]}</text></g>)}
        <text className="pulse dim" x="160" y="108">spread the picks as far apart as possible</text>
      </svg>
      <p className="cap">Choose k candies so the smallest gap between picks is as large as possible</p>
    </div>
  )
}
