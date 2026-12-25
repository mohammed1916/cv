const css = `
.ov2547 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2547 svg { width: 100%; max-width: 420px; height: auto; }
.ov2547 .box { fill: var(--surface2); stroke: var(--border); }
.ov2547 .hi { fill: var(--primary); opacity: 0.35; }
.ov2547 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2547 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2547 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2547-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2547-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2547 .move { animation: ov2547-a 4s ease-in-out infinite; }
.ov2547 .pulse { animation: ov2547-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2547 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2547" role="img" aria-label="Array cut into pieces with a cost per cut">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,1,3,2].map((v,i)=><g key={i}><rect className="box" x={18+i*56} y="40" width="44" height="34" rx="6" /><text x={40+i*56} y="57">{v}</text></g>)}
        <line className="pulse" x1="100" y1="28" x2="100" y2="84" stroke="var(--primary)" strokeWidth="2" />
        <line className="pulse" x1="212" y1="28" x2="212" y2="84" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="112">cut cost plus repeat penalty</text>
      </svg>
      <p className="cap">Split an array into pieces, paying a cost per piece and a penalty for repeats</p>
    </div>
  )
}
