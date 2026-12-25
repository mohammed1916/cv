const css = `
.ov2516 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2516 svg { width: 100%; max-width: 420px; height: auto; }
.ov2516 .box { fill: var(--surface2); stroke: var(--border); }
.ov2516 .hi { fill: var(--primary); opacity: 0.35; }
.ov2516 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2516 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2516 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2516-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2516-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2516 .move { animation: ov2516-a 4s ease-in-out infinite; }
.ov2516 .pulse { animation: ov2516-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2516 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2516" role="img" aria-label="Two ends of a string with characters taken from left and right">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["a","b","c","a","b","c"].map((c,i)=><g key={i}><rect className={i<2||i>3?"hi":"box"} x={20+i*48} y="40" width="40" height="36" rx="6" /><text x={40+i*48} y="58">{c}</text></g>)}
        <rect className="move" x="16" y="34" width="50" height="48" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">take from the ends, fewest characters</text>
      </svg>
      <p className="cap">Take characters from both ends until each letter is taken enough times</p>
    </div>
  )
}
