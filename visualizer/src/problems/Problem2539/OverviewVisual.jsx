const css = `
.ov2539 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2539 svg { width: 100%; max-width: 420px; height: auto; }
.ov2539 .box { fill: var(--surface2); stroke: var(--border); }
.ov2539 .hi { fill: var(--primary); opacity: 0.35; }
.ov2539 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2539 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2539 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2539-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2539-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2539 .move { animation: ov2539-a 4s ease-in-out infinite; }
.ov2539 .pulse { animation: ov2539-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2539 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2539" role="img" aria-label="Letters with equal counts grouped">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["a","a","b","b","c"].map((c,i)=><g key={i}><rect className={c==="c"?"box":"hi"} x={22+i*56} y="40" width="46" height="36" rx="6" /><text x={45+i*56} y="58">{c}</text></g>)}
        <text className="dim" x="160" y="108">every letter used must repeat equally</text>
      </svg>
      <p className="cap">Count subsequences whose letters all share one frequency</p>
    </div>
  )
}
