const css = `
.ov2545 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2545 svg { width: 100%; max-width: 420px; height: auto; }
.ov2545 .box { fill: var(--surface2); stroke: var(--border); }
.ov2545 .hi { fill: var(--primary); opacity: 0.35; }
.ov2545 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2545 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2545 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2545-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2545-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2545 .move { animation: ov2545-a 4s ease-in-out infinite; }
.ov2545 .pulse { animation: ov2545-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2545 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2545" role="img" aria-label="Score table rows reordered by one column">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[80,"8"],[62,"4"],[94,"9"]].map(([s],i)=><g key={i}><rect className="box" x={60} y={16+i*30} width="120" height="24" rx="4" /><text x={120} y={28+i*30}>{"student "+(i+1)+": "+s}</text></g>)}
        <rect className="pulse" x="60" y="16" width="120" height="24" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="122">highest score in column k goes first</text>
      </svg>
      <p className="cap">Sort student rows by their score in column k</p>
    </div>
  )
}
