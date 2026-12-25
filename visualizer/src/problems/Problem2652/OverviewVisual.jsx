const css = `
.ov2652 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2652 svg { width: 100%; max-width: 420px; height: auto; }
.ov2652 .box { fill: var(--surface2); stroke: var(--border); }
.ov2652 .hi { fill: var(--primary); opacity: 0.35; }
.ov2652 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2652 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2652 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2652-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2652-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2652 .move { animation: ov2652-a 4s ease-in-out infinite; }
.ov2652 .pulse { animation: ov2652-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2652 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2652" role="img" aria-label="Number line with matching multiples lit">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {Array.from({length:10},(_,i)=><g key={i}><rect className={(i+1)%3===0||(i+1)%5===0||(i+1)%7===0?"hi":"box"} x={12+i*30} y="44" width="26" height="30" rx="4" /><text x={25+i*30} y="59">{i+1}</text></g>)}
        <text className="pulse dim" x="160" y="108">add only the lit numbers</text>
      </svg>
      <p className="cap">Sum numbers from 1 to n divisible by 3, 5 or 7</p>
    </div>
  )
}
