const css = `
.ov2654 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2654 svg { width: 100%; max-width: 420px; height: auto; }
.ov2654 .box { fill: var(--surface2); stroke: var(--border); }
.ov2654 .hi { fill: var(--primary); opacity: 0.35; }
.ov2654 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2654 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2654 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2654-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2654-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2654 .move { animation: ov2654-a 4s ease-in-out infinite; }
.ov2654 .pulse { animation: ov2654-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2654 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2654" role="img" aria-label="Adjacent pairs merged by gcd until ones appear">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[6,10,15].map((v,i)=><g key={i}><rect className="box" x={40+i*80} y="36" width="50" height="34" rx="6" /><text x={65+i*80} y="53">{v}</text></g>)}
        <path className="pulse" d="M90 52 L120 52 M170 52 L200 52" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">gcd of neighbours until all are 1</text>
      </svg>
      <p className="cap">Reduce every element to 1 by taking gcds of neighbours</p>
    </div>
  )
}
