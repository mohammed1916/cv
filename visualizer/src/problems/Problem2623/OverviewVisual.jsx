const css = `
.ov2623 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2623 svg { width: 100%; max-width: 420px; height: auto; }
.ov2623 .box { fill: var(--surface2); stroke: var(--border); }
.ov2623 .hi { fill: var(--primary); opacity: 0.35; }
.ov2623 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2623 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2623 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2623-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2623-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2623 .move { animation: ov2623-a 4s ease-in-out infinite; }
.ov2623 .pulse { animation: ov2623-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2623 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2623" role="img" aria-label="Calls answered from a stored memo table">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[["f(2)","compute"],["f(2)","reuse"],["f(3)","compute"]].map(([c,m],i)=><g key={i}><rect className={m==="reuse"?"hi":"box"} x={30+i*94} y="40" width="80" height="36" rx="6" /><text x={70+i*94} y="50">{c}</text><text className="dim" x={70+i*94} y="66">{m}</text></g>)}
        <text className="pulse dim" x="160" y="108">a repeat call returns the stored value</text>
      </svg>
      <p className="cap">Memoize a function so repeated calls reuse stored results</p>
    </div>
  )
}
