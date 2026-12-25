const css = `
.ov2512 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2512 svg { width: 100%; max-width: 420px; height: auto; }
.ov2512 .box { fill: var(--surface2); stroke: var(--border); }
.ov2512 .hi { fill: var(--primary); opacity: 0.35; }
.ov2512 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2512 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2512 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2512-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2512-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2512 .move { animation: ov2512-a 4s ease-in-out infinite; }
.ov2512 .pulse { animation: ov2512-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2512 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2512" role="img" aria-label="Students ranked by a positive minus negative score">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[["A",3],["B",1],["C",2]].map(([n,s],i)=><g key={n}><rect className="box" x="40" y={18+i*34} width="60" height="26" rx="5" /><text x="70" y={31+i*34}>{n}</text><rect className="hi" x="110" y={18+i*34} width={s*50} height="26" rx="5" /><text className="dim" x={120+s*50} y={31+i*34}>{s}</text></g>)}
        <text className="dim" x="160" y="122">rank by score, keep the top k</text>
      </svg>
      <p className="cap">Score students by good and bad words, return the top k</p>
    </div>
  )
}
