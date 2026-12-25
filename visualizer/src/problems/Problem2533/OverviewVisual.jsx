const css = `
.ov2533 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2533 svg { width: 100%; max-width: 420px; height: auto; }
.ov2533 .box { fill: var(--surface2); stroke: var(--border); }
.ov2533 .hi { fill: var(--primary); opacity: 0.35; }
.ov2533 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2533 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2533 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2533-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2533-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2533 .move { animation: ov2533-a 4s ease-in-out infinite; }
.ov2533 .pulse { animation: ov2533-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2533 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2533" role="img" aria-label="Binary string built from blocks of zeros and ones">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="hi" x="24" y="40" width="60" height="30" rx="5" /><text x="54" y="55">00</text>
        <rect className="box" x="90" y="40" width="60" height="30" rx="5" /><text x="120" y="55">1</text>
        <rect className="hi" x="156" y="40" width="60" height="30" rx="5" /><text x="186" y="55">000</text>
        <text className="pulse dim" x="160" y="104">blocks stitched in any order</text>
      </svg>
      <p className="cap">Count binary strings built from zero and one blocks</p>
    </div>
  )
}
