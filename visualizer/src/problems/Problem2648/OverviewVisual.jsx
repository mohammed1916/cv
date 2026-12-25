const css = `
.ov2648 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2648 svg { width: 100%; max-width: 420px; height: auto; }
.ov2648 .box { fill: var(--surface2); stroke: var(--border); }
.ov2648 .hi { fill: var(--primary); opacity: 0.35; }
.ov2648 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2648 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2648 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2648-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2648-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2648 .move { animation: ov2648-a 4s ease-in-out infinite; }
.ov2648 .pulse { animation: ov2648-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2648 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2648" role="img" aria-label="Sequence of numbers yielded in order">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,1,2,3].map((v,i)=><g key={i}><rect className={i===4?"hi":"box"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">each next value is the sum of two before</text>
      </svg>
      <p className="cap">Yield Fibonacci numbers one at a time from a generator</p>
    </div>
  )
}
