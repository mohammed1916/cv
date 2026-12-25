const css = `
.ov2496 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2496 svg { width: 100%; max-width: 420px; height: auto; }
.ov2496 .box { fill: var(--surface2); stroke: var(--border); }
.ov2496 .hi { fill: var(--primary); opacity: 0.35; }
.ov2496 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2496 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2496 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2496-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2496-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2496 .move { animation: ov2496-a 4s ease-in-out infinite; }
.ov2496 .pulse { animation: ov2496-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2496 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2496" role="img" aria-label="Strings with values, the largest picked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["12","ab","3c","900"].map((s,i)=><g key={i}><rect className="box" x={28+i*72} y="34" width="60" height="40" rx="6" /><text x={58+i*72} y="54">{s}</text><text className="dim" x={58+i*72} y="86">{i===3?"v=3":"v="+(s.length)}</text></g>)}
        <rect className="pulse" x="244" y="30" width="60" height="48" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="115">keep the largest value</text>
      </svg>
      <p className="cap">Each string gets a value: its length if numeric, else its letter count</p>
    </div>
  )
}
