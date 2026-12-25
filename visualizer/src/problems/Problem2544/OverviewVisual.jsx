const css = `
.ov2544 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2544 svg { width: 100%; max-width: 420px; height: auto; }
.ov2544 .box { fill: var(--surface2); stroke: var(--border); }
.ov2544 .hi { fill: var(--primary); opacity: 0.35; }
.ov2544 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2544 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2544 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2544-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2544-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2544 .move { animation: ov2544-a 4s ease-in-out infinite; }
.ov2544 .pulse { animation: ov2544-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2544 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2544" role="img" aria-label="Digits with alternating signs">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["5","2","1"].map((d,i)=><g key={i}><rect className="box" x={70+i*60} y="36" width="46" height="36" rx="6" /><text x={93+i*60} y="54">{d}</text><text className="pulse" x={93+i*60} y="88">{i%2?"-":"+"}</text></g>)}
        <text className="dim" x="160" y="116">signs alternate, first digit positive</text>
      </svg>
      <p className="cap">Alternating digit sum: plus the first, minus the next</p>
    </div>
  )
}
