const css = `
.ov2638 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2638 svg { width: 100%; max-width: 420px; height: auto; }
.ov2638 .box { fill: var(--surface2); stroke: var(--border); }
.ov2638 .hi { fill: var(--primary); opacity: 0.35; }
.ov2638 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2638 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2638 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2638-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2638-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2638 .move { animation: ov2638-a 4s ease-in-out infinite; }
.ov2638 .pulse { animation: ov2638-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2638 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2638" role="img" aria-label="Numbers where pairs with difference k are linked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,4,5,7].map((v,i)=><g key={i}><circle cx={40+i*70} cy="54" r="16" className={i===0||i===2?"hi":"box"} /><text x={40+i*70} y="54">{v}</text></g>)}
        <path className="pulse" d="M40 36 Q 75 10 110 36" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="112">avoid picking linked pairs together</text>
      </svg>
      <p className="cap">Count subsets with no two values differing by k</p>
    </div>
  )
}
