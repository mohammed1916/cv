const css = `
.ov2644 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2644 svg { width: 100%; max-width: 420px; height: auto; }
.ov2644 .box { fill: var(--surface2); stroke: var(--border); }
.ov2644 .hi { fill: var(--primary); opacity: 0.35; }
.ov2644 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2644 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2644 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2644-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2644-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2644 .move { animation: ov2644-a 4s ease-in-out infinite; }
.ov2644 .pulse { animation: ov2644-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2644 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2644" role="img" aria-label="Numbers checked against divisors">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[5,2,3].map((d,i)=><g key={d}><rect className={i===1?"hi":"box"} x={40+i*80} y="30" width="54" height="34" rx="6" /><text x={67+i*80} y="47">{"÷"+d}</text></g>)}
        <text className="pulse dim" x="160" y="104">most multiples wins, smallest on ties</text>
      </svg>
      <p className="cap">Pick the divisor that divides the most numbers</p>
    </div>
  )
}
