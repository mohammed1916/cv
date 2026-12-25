const css = `
.ov2489 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2489 svg { width: 100%; max-width: 420px; height: auto; }
.ov2489 .box { fill: var(--surface2); stroke: var(--border); }
.ov2489 .hi { fill: var(--primary); opacity: 0.35; }
.ov2489 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2489 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2489 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2489-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2489-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2489 .move { animation: ov2489-a 4s ease-in-out infinite; }
.ov2489 .pulse { animation: ov2489-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2489 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2489" role="img" aria-label="Binary string with a highlighted substring checking a ratio">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["1","0","1","1","0","0"].map((c,i)=><g key={i}><rect className="box" x={22+i*48} y="36" width="40" height="40" rx="6" /><text x={42+i*48} y="56">{c}</text></g>)}
        <rect className="move" x="18" y="30" width="96" height="52" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="110">ones : zeros must match the ratio</text>
      </svg>
      <p className="cap">Count substrings whose ones and zeros keep a fixed ratio</p>
    </div>
  )
}
