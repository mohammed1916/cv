const css = `
.ov2514 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2514 svg { width: 100%; max-width: 420px; height: auto; }
.ov2514 .box { fill: var(--surface2); stroke: var(--border); }
.ov2514 .hi { fill: var(--primary); opacity: 0.35; }
.ov2514 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2514 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2514 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2514-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2514-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2514 .move { animation: ov2514-a 4s ease-in-out infinite; }
.ov2514 .pulse { animation: ov2514-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2514 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2514" role="img" aria-label="Letters inside words permuted, with a count">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="40" y="30" width="110" height="46" rx="8" /><text x="95" y="53">ab c</text>
        <rect className="move" x="170" y="30" width="110" height="46" rx="8" fill="var(--primary)" opacity="0.3" /><text x="225" y="53">ba c</text>
        <text className="dim" x="160" y="108">each word arrangement multiplies the count</text>
      </svg>
      <p className="cap">Count arrangements of letters inside each word</p>
    </div>
  )
}
