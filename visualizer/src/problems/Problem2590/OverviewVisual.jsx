const css = `
.ov2590 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2590 svg { width: 100%; max-width: 420px; height: auto; }
.ov2590 .box { fill: var(--surface2); stroke: var(--border); }
.ov2590 .hi { fill: var(--primary); opacity: 0.35; }
.ov2590 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2590 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2590 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2590-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2590-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2590 .move { animation: ov2590-a 4s ease-in-out infinite; }
.ov2590 .pulse { animation: ov2590-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2590 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2590" role="img" aria-label="Task cards sorted by due date with done ones dimmed">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[20,"Write"],[35,"Test"],[50,"Ship"]].map(([d,t],i)=><g key={t}><rect className={i===1?"hi":"box"} x="40" y={14+i*34} width="200" height="26" rx="6" /><text x="140" y={27+i*34}>{t}</text><text className="dim" x="260" y={27+i*34}>{"day "+d}</text></g>)}
        <text className="pulse dim" x="160" y="122">unfinished tasks, earliest due first</text>
      </svg>
      <p className="cap">Keep a todo list per user, list unfinished tasks by due date</p>
    </div>
  )
}
