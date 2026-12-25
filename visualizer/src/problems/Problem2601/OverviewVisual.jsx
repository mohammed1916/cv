const css = `
.ov2601 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2601 svg { width: 100%; max-width: 420px; height: auto; }
.ov2601 .box { fill: var(--surface2); stroke: var(--border); }
.ov2601 .hi { fill: var(--primary); opacity: 0.35; }
.ov2601 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2601 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2601 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2601-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2601-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2601 .move { animation: ov2601-a 4s ease-in-out infinite; }
.ov2601 .pulse { animation: ov2601-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2601 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2601" role="img" aria-label="Numbers with primes subtracted to make a rising line">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[10,"7"],[13,"11"],[17,"15"]].map(([v,n],i)=><g key={v}><rect className="box" x={30+i*90} y="40" width="56" height="34" rx="6" /><text x={58+i*90} y="57">{v}</text><text className="dim" x={58+i*90} y="90">{"-"+n}</text></g>)}
        <text className="dim" x="160" y="118">each result must exceed the one before</text>
      </svg>
      <p className="cap">Subtract primes in order to keep the array strictly increasing</p>
    </div>
  )
}
