const css = `
.ov2624 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2624 svg { width: 100%; max-width: 420px; height: auto; }
.ov2624 .box { fill: var(--surface2); stroke: var(--border); }
.ov2624 .hi { fill: var(--primary); opacity: 0.35; }
.ov2624 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2624 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2624 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2624-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2624-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2624 .move { animation: ov2624-a 4s ease-in-out infinite; }
.ov2624 .pulse { animation: ov2624-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2624 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2624" role="img" aria-label="Flat values poured into a grid along a snake path">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3,6,5,4].map((v,i)=>{const r=i<3?0:1; const c=i<3?i:5-i; return <g key={i}><rect className="box" x={70+c*60} y={20+r*44} width="46" height="30" rx="5" /><text x={93+c*60} y={35+r*44}>{v}</text></g>})}
        <path className="pulse" d="M93 35 L213 35 L213 79 L93 79" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="120">fill row by row, reverse the second</text>
      </svg>
      <p className="cap">Reshape a flat array into rows and columns in snail order</p>
    </div>
  )
}
