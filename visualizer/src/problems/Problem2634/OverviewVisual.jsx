const css = `
.ov2634 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2634 svg { width: 100%; max-width: 420px; height: auto; }
.ov2634 .box { fill: var(--surface2); stroke: var(--border); }
.ov2634 .hi { fill: var(--primary); opacity: 0.35; }
.ov2634 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2634 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2634 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2634-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2634-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2634 .move { animation: ov2634-a 4s ease-in-out infinite; }
.ov2634 .pulse { animation: ov2634-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2634 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2634" role="img" aria-label="Array items passing or failing a test">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[3,-1,4,-2,5].map((v,i)=><g key={i}><rect className={v>0?"hi":"box"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">keep the items the test accepts</text>
      </svg>
      <p className="cap">Keep only elements for which a filter returns true</p>
    </div>
  )
}
