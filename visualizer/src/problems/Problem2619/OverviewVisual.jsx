const css = `
.ov2619 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2619 svg { width: 100%; max-width: 420px; height: auto; }
.ov2619 .box { fill: var(--surface2); stroke: var(--border); }
.ov2619 .hi { fill: var(--primary); opacity: 0.35; }
.ov2619 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2619 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2619 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2619-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2619-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2619 .move { animation: ov2619-a 4s ease-in-out infinite; }
.ov2619 .pulse { animation: ov2619-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2619 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2619" role="img" aria-label="Array with the last item picked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[4,8,2].map((v,i)=><g key={i}><rect className={i===2?"hi":"box"} x={40+i*70} y="40" width="54" height="34" rx="6" /><text x={67+i*70} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">read the final slot, or -1</text>
      </svg>
      <p className="cap">Return the last element of an array, or -1 when empty</p>
    </div>
  )
}
