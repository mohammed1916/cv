const css = `
.ov2523 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2523 svg { width: 100%; max-width: 420px; height: auto; }
.ov2523 .box { fill: var(--surface2); stroke: var(--border); }
.ov2523 .hi { fill: var(--primary); opacity: 0.35; }
.ov2523 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2523 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2523 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2523-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2523-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2523 .move { animation: ov2523-a 4s ease-in-out infinite; }
.ov2523 .pulse { animation: ov2523-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2523 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2523" role="img" aria-label="Primes on a number line with the closest pair joined">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[5,7,11,13,17].map((p,i)=><g key={p}><circle cx={30+i*64} cy="60" r="12" className={i===2||i===3?"hi":"box"} /><text x={30+i*64} y="60">{p}</text></g>)}
        <path className="pulse" d="M158 40 Q 170 16 190 40" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">smallest gap between neighbouring primes</text>
      </svg>
      <p className="cap">Find the two closest primes in a range</p>
    </div>
  )
}
