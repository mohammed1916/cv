const css = `
.ov2565 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2565 svg { width: 100%; max-width: 420px; height: auto; }
.ov2565 .box { fill: var(--surface2); stroke: var(--border); }
.ov2565 .hi { fill: var(--primary); opacity: 0.35; }
.ov2565 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2565 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2565 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2565-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2565-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2565 .move { animation: ov2565-a 4s ease-in-out infinite; }
.ov2565 .pulse { animation: ov2565-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2565 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2565" role="img" aria-label="Two strings with a removed middle block">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <text x="160" y="28">s: a b c d</text>
        {"abcxd".split("").map((c,i)=><g key={i}><rect className={i>=2&&i<=3?"hi":"box"} x={40+i*48} y="50" width="36" height="30" rx="5" /><text x={58+i*48} y="65">{c}</text></g>)}
        <text className="pulse dim" x="160" y="108">remove the middle block of t</text>
      </svg>
      <p className="cap">Remove one contiguous block of t so the rest fits inside s</p>
    </div>
  )
}
