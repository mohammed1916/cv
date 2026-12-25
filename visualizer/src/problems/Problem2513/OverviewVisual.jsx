const css = `
.ov2513 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2513 svg { width: 100%; max-width: 420px; height: auto; }
.ov2513 .box { fill: var(--surface2); stroke: var(--border); }
.ov2513 .hi { fill: var(--primary); opacity: 0.35; }
.ov2513 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2513 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2513 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2513-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2513-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2513 .move { animation: ov2513-a 4s ease-in-out infinite; }
.ov2513 .pulse { animation: ov2513-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2513 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2513" role="img" aria-label="Two number sets split so no value divides the other set">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="40" y="22" width="110" height="80" rx="8" /><rect className="hi" x="170" y="22" width="110" height="80" rx="8" />
        {[1,2,3,4,5].map(i=><text key={i} className="pulse" x={60+(i-1)*18} y="62">{i}</text>)}
        <text className="dim" x="160" y="122">two sets, each value avoids the other divisors</text>
      </svg>
      <p className="cap">Smallest maximum that keeps two sets apart by divisors</p>
    </div>
  )
}
