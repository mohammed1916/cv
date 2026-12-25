const css = `
.ov2678 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2678 svg { width: 100%; max-width: 420px; height: auto; }
.ov2678 .box { fill: var(--surface2); stroke: var(--border); }
.ov2678 .hi { fill: var(--primary); opacity: 0.35; }
.ov2678 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2678 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2678 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2678-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2678-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2678 .move { animation: ov2678-a 4s ease-in-out infinite; }
.ov2678 .pulse { animation: ov2678-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2678 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2678" role="img" aria-label="Passenger strings with the age slot highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["A1","B2","C3"].map((s,i)=><g key={s}><rect className="box" x="40" y={16+i*30} width="200" height="24" rx="4" /><rect className={i===1?"hi":"box"} x="200" y={16+i*30} width="30" height="24" rx="4" /><text x="140" y={28+i*30}>{"passenger "+s}</text></g>)}
        <text className="pulse dim" x="160" y="122">read the age slot, count 60+</text>
      </svg>
      <p className="cap">Count passengers aged 60 or older from fixed-width detail strings</p>
    </div>
  )
}
