const css = `
.ov2666 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2666 svg { width: 100%; max-width: 420px; height: auto; }
.ov2666 .box { fill: var(--surface2); stroke: var(--border); }
.ov2666 .hi { fill: var(--primary); opacity: 0.35; }
.ov2666 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2666 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2666 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2666-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2666-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2666 .move { animation: ov2666-a 4s ease-in-out infinite; }
.ov2666 .pulse { animation: ov2666-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2666 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2666" role="img" aria-label="Wrapper returning the first result on later calls">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["run","cached","cached"].map((t,i)=><g key={i}><rect className={i===0?"hi":"box"} x={40+i*84} y="40" width="70" height="34" rx="6" /><text x={75+i*84} y="57">{t}</text></g>)}
        <text className="dim" x="160" y="108">only the first call does real work</text>
      </svg>
      <p className="cap">Let a function run once, then return its first result</p>
    </div>
  )
}
