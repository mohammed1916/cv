const css = `
.ov2495 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2495 svg { width: 100%; max-width: 420px; height: auto; }
.ov2495 .box { fill: var(--surface2); stroke: var(--border); }
.ov2495 .hi { fill: var(--primary); opacity: 0.35; }
.ov2495 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2495 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2495 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2495-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2495-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2495 .move { animation: ov2495-a 4s ease-in-out infinite; }
.ov2495 .pulse { animation: ov2495-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2495 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2495" role="img" aria-label="Array with even values highlighted and a window that includes one">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[3,5,4,7,9].map((v,i)=><g key={i}><rect className={v%2===0?"hi":"box"} x={20+i*56} y="40" width="50" height="40" rx="6" /><text x={45+i*56} y="60">{v}</text></g>)}
        <rect className="move" x="18" y="32" width="110" height="56" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="112">count windows that contain an even value</text>
      </svg>
      <p className="cap">A subarray is counted if it holds at least one even value</p>
    </div>
  )
}
