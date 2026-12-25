const css = `
.ov2569 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2569 svg { width: 100%; max-width: 420px; height: auto; }
.ov2569 .box { fill: var(--surface2); stroke: var(--border); }
.ov2569 .hi { fill: var(--primary); opacity: 0.35; }
.ov2569 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2569 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2569 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2569-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2569-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2569 .move { animation: ov2569-a 4s ease-in-out infinite; }
.ov2569 .pulse { animation: ov2569-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2569 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2569" role="img" aria-label="Two arrays with a flip range and running total">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,0,1,1].map((v,i)=><g key={i}><rect className={i>=1&&i<=2?"hi":"box"} x={40+i*52} y="28" width="42" height="30" rx="5" /><text x={61+i*52} y="43">{v}</text></g>)}
        <rect className="move" x="92" y="22" width="60" height="42" rx="6" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="104">flip a range, then report the sum</text>
      </svg>
      <p className="cap">Process bit flips, adds and sum queries on two arrays</p>
    </div>
  )
}
