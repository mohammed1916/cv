const css = `
.ov2566 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2566 svg { width: 100%; max-width: 420px; height: auto; }
.ov2566 .box { fill: var(--surface2); stroke: var(--border); }
.ov2566 .hi { fill: var(--primary); opacity: 0.35; }
.ov2566 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2566 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2566 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2566-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2566-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2566 .move { animation: ov2566-a 4s ease-in-out infinite; }
.ov2566 .pulse { animation: ov2566-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2566 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2566" role="img" aria-label="Digits of a number with one digit swapped">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["1","1","8","9","1"].map((d,i)=><g key={i}><rect className={d==="1"?"hi":"box"} x={24+i*56} y="40" width="46" height="34" rx="6" /><text x={47+i*56} y="57">{d}</text></g>)}
        <text className="pulse dim" x="160" y="104">largest minus smallest after one remap</text>
      </svg>
      <p className="cap">Remap one digit to make the largest and smallest numbers, then subtract</p>
    </div>
  )
}
