const css = `
.ov2637 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2637 svg { width: 100%; max-width: 420px; height: auto; }
.ov2637 .box { fill: var(--surface2); stroke: var(--border); }
.ov2637 .hi { fill: var(--primary); opacity: 0.35; }
.ov2637 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2637 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2637 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2637-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2637-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2637 .move { animation: ov2637-a 4s ease-in-out infinite; }
.ov2637 .pulse { animation: ov2637-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2637 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2637" role="img" aria-label="Race between a result and a timer">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="hi" x="30" y="30" width="200" height="22" rx="6" /><text x="130" y="41">result in time?</text>
        <rect className="box" x="30" y="70" width="260" height="22" rx="6" /><text x="160" y="81">timer fires at limit</text>
        <text className="pulse dim" x="160" y="118">whichever finishes first wins</text>
      </svg>
      <p className="cap">Reject a promise if it takes longer than a time limit</p>
    </div>
  )
}
