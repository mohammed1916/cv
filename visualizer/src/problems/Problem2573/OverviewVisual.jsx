const css = `
.ov2573 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2573 svg { width: 100%; max-width: 420px; height: auto; }
.ov2573 .box { fill: var(--surface2); stroke: var(--border); }
.ov2573 .hi { fill: var(--primary); opacity: 0.35; }
.ov2573 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2573 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2573 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2573-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2573-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2573 .move { animation: ov2573-a 4s ease-in-out infinite; }
.ov2573 .pulse { animation: ov2573-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2573 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2573" role="img" aria-label="Letters placed so shared prefix lengths match">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["a","a","b"].map((c,i)=><g key={i}><rect className="box" x={60+i*60} y="30" width="48" height="36" rx="6" /><text x={84+i*60} y="48">{c}</text></g>)}
        <path className="pulse" d="M84 68 Q 150 98 210 68" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="118">check shared prefix lengths</text>
      </svg>
      <p className="cap">Build a string that matches a given LCP matrix</p>
    </div>
  )
}
