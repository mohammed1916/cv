const css = `
.ov2677 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2677 svg { width: 100%; max-width: 420px; height: auto; }
.ov2677 .box { fill: var(--surface2); stroke: var(--border); }
.ov2677 .hi { fill: var(--primary); opacity: 0.35; }
.ov2677 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2677 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2677 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2677-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2677-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2677 .move { animation: ov2677-a 4s ease-in-out infinite; }
.ov2677 .pulse { animation: ov2677-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2677 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2677" role="img" aria-label="Array cut into fixed-size groups">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3,4,5].map((v,i)=><g key={i}><rect className={i<2?"hi":i<4?"box":"hi"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <line className="pulse" x1="128" y1="28" x2="128" y2="84" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">groups of size k, remainder last</text>
      </svg>
      <p className="cap">Split an array into chunks of a given size, last one may be shorter</p>
    </div>
  )
}
