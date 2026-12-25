const css = `
.ov2559 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2559 svg { width: 100%; max-width: 420px; height: auto; }
.ov2559 .box { fill: var(--surface2); stroke: var(--border); }
.ov2559 .hi { fill: var(--primary); opacity: 0.35; }
.ov2559 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2559 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2559 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2559-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2559-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2559 .move { animation: ov2559-a 4s ease-in-out infinite; }
.ov2559 .pulse { animation: ov2559-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2559 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2559" role="img" aria-label="Word list with vowel-ended words highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["ale","cat","oboe","dog","ida"].map((w,i)=><g key={w}><rect className={/^[aeiou].*[aeiou]$/.test(w)?"hi":"box"} x={18+i*58} y="40" width="52" height="34" rx="6" /><text x={44+i*58} y="57">{w}</text></g>)}
        <text className="dim" x="160" y="108">count vowel-to-vowel words in each range</text>
      </svg>
      <p className="cap">Count words that start and end with a vowel in each range</p>
    </div>
  )
}
