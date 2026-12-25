const css = `
.ov2506 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2506 svg { width: 100%; max-width: 420px; height: auto; }
.ov2506 .box { fill: var(--surface2); stroke: var(--border); }
.ov2506 .hi { fill: var(--primary); opacity: 0.35; }
.ov2506 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2506 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2506 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2506-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2506-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2506 .move { animation: ov2506-a 4s ease-in-out infinite; }
.ov2506 .pulse { animation: ov2506-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2506 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2506" role="img" aria-label="Words grouped by their letter set">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[["abc","cab"],["ad","da"],["x","yz"]].map(([a,b],i)=><g key={a}><rect className="box" x="30" y={20+i*36} width="70" height="26" rx="5" /><text x="65" y={33+i*36}>{a}</text><rect className="box" x="190" y={20+i*36} width="70" height="26" rx="5" /><text x="225" y={33+i*36}>{b}</text><path className="pulse" d={`M104 ${33+i*36} L188 ${33+i*36}`} stroke="var(--primary)" strokeWidth="2" /></g>)}
        <text className="dim" x="160" y="122">same letter set = similar pair</text>
      </svg>
      <p className="cap">Words with the same letters form a pair</p>
    </div>
  )
}
