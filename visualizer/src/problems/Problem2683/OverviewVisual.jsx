const css = `
.ov2683 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2683 svg { width: 100%; max-width: 420px; height: auto; }
.ov2683 .box { fill: var(--surface2); stroke: var(--border); }
.ov2683 .hi { fill: var(--primary); opacity: 0.35; }
.ov2683 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2683 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2683 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2683-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2683-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2683 .move { animation: ov2683-a 4s ease-in-out infinite; }
.ov2683 .pulse { animation: ov2683-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2683 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2683" role="img" aria-label="Circular neighbours combined by XOR">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,1,0].map((v,i)=><g key={i}><rect className="box" x={60+i*70} y="40" width="46" height="34" rx="6" /><text x={83+i*70} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">does a valid original binary array exist</text>
      </svg>
      <p className="cap">Check if a valid binary array can produce a derived array of XORs</p>
    </div>
  )
}
