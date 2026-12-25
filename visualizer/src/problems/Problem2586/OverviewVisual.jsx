const css = `
.ov2586 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2586 svg { width: 100%; max-width: 420px; height: auto; }
.ov2586 .box { fill: var(--surface2); stroke: var(--border); }
.ov2586 .hi { fill: var(--primary); opacity: 0.35; }
.ov2586 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2586 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2586 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2586-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2586-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2586 .move { animation: ov2586-a 4s ease-in-out infinite; }
.ov2586 .pulse { animation: ov2586-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2586 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2586" role="img" aria-label="Words in a row with vowel-ended words lit">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["apple","bee","tea","sky"].map((w,i)=><g key={w}><rect className={/^[aeiou].*[aeiou]$/.test(w)?"hi":"box"} x={18+i*74} y="40" width="66" height="34" rx="6" /><text x={51+i*74} y="57">{w}</text></g>)}
        <text className="dim" x="160" y="108">count matches inside the query range</text>
      </svg>
      <p className="cap">Count words in a range that start and end with a vowel</p>
    </div>
  )
}
