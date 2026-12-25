const css = `
.ov2578 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2578 svg { width: 100%; max-width: 420px; height: auto; }
.ov2578 .box { fill: var(--surface2); stroke: var(--border); }
.ov2578 .hi { fill: var(--primary); opacity: 0.35; }
.ov2578 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2578 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2578 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2578-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2578-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2578 .move { animation: ov2578-a 4s ease-in-out infinite; }
.ov2578 .pulse { animation: ov2578-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2578 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2578" role="img" aria-label="Digits sorted and dealt into two numbers">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["2","4","3","1"].map((d,i)=><g key={i}><rect className="box" x={40+i*56} y="30" width="44" height="34" rx="6" /><text x={62+i*56} y="47">{d}</text></g>)}
        <path className="pulse" d="M62 66 L120 96 M118 66 L62 96" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="118">deal sorted digits into two numbers</text>
      </svg>
      <p className="cap">Split the digits of a number into two numbers with the smallest sum</p>
    </div>
  )
}
