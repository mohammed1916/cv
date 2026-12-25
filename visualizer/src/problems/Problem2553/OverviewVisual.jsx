const css = `
.ov2553 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2553 svg { width: 100%; max-width: 420px; height: auto; }
.ov2553 .box { fill: var(--surface2); stroke: var(--border); }
.ov2553 .hi { fill: var(--primary); opacity: 0.35; }
.ov2553 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2553 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2553 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2553-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2553-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2553 .move { animation: ov2553-a 4s ease-in-out infinite; }
.ov2553 .pulse { animation: ov2553-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2553 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2553" role="img" aria-label="Numbers expanded into their digits">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[13,"1 3"],[25,"2 5"]].map(([n,d],i)=><g key={n}><rect className="box" x={40+i*130} y="26" width="70" height="30" rx="6" /><text x={75+i*130} y="41">{n}</text><text className="pulse" x={75+i*130} y="78">{d}</text></g>)}
        <text className="dim" x="160" y="116">digits are placed in the same order</text>
      </svg>
      <p className="cap">Replace each number with its digits, keep the order</p>
    </div>
  )
}
