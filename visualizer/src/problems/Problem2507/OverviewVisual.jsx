const css = `
.ov2507 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2507 svg { width: 100%; max-width: 420px; height: auto; }
.ov2507 .box { fill: var(--surface2); stroke: var(--border); }
.ov2507 .hi { fill: var(--primary); opacity: 0.35; }
.ov2507 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2507 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2507 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2507-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2507-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2507 .move { animation: ov2507-a 4s ease-in-out infinite; }
.ov2507 .pulse { animation: ov2507-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2507 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2507" role="img" aria-label="Number shrinking through its prime factor sums">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[12,"2 + 2 + 3"],[7,"7"]].map(([n,s],i)=><g key={n}><rect className="box" x={40+i*150} y="30" width="90" height="40" rx="8" /><text x={85+i*150} y="50">{n}</text><text className="dim" x={85+i*150} y="88">{s}</text></g>)}
        <text className="pulse" x="160" y="120">n becomes the sum of primes</text>
      </svg>
      <p className="cap">Replace n by the sum of its prime factors until it stops changing</p>
    </div>
  )
}
