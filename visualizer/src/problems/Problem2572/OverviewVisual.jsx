const css = `
.ov2572 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2572 svg { width: 100%; max-width: 420px; height: auto; }
.ov2572 .box { fill: var(--surface2); stroke: var(--border); }
.ov2572 .hi { fill: var(--primary); opacity: 0.35; }
.ov2572 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2572 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2572 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2572-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2572-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2572 .move { animation: ov2572-a 4s ease-in-out infinite; }
.ov2572 .pulse { animation: ov2572-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2572 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2572" role="img" aria-label="Values with square factors crossed out">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,3,4,5,6].map((v,i)=><g key={i}><rect className={v===4?"box":"hi"} x={22+i*56} y="40" width="44" height="34" rx="6" /><text x={44+i*56} y="57">{v}</text></g>)}
        <text className="dim" x="160" y="108">subsets free of square factors, empty counted</text>
      </svg>
      <p className="cap">Count subsets where no value is repeated as a square factor</p>
    </div>
  )
}
