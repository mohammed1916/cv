const css = `
.ov2632 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2632 svg { width: 100%; max-width: 420px; height: auto; }
.ov2632 .box { fill: var(--surface2); stroke: var(--border); }
.ov2632 .hi { fill: var(--primary); opacity: 0.35; }
.ov2632 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2632 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2632 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2632-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2632-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2632 .move { animation: ov2632-a 4s ease-in-out infinite; }
.ov2632 .pulse { animation: ov2632-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2632 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2632" role="img" aria-label="Arguments gathered one at a time">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3].map((v,i)=><g key={i}><rect className={i<2?"hi":"box"} x={40+i*70} y="40" width="50" height="34" rx="6" /><text x={65+i*70} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">call once the count is reached</text>
      </svg>
      <p className="cap">Curry a function: collect arguments until enough arrive</p>
    </div>
  )
}
