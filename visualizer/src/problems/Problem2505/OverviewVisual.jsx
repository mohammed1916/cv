const css = `
.ov2505 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2505 svg { width: 100%; max-width: 420px; height: auto; }
.ov2505 .box { fill: var(--surface2); stroke: var(--border); }
.ov2505 .hi { fill: var(--primary); opacity: 0.35; }
.ov2505 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2505 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2505 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2505-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2505-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2505 .move { animation: ov2505-a 4s ease-in-out infinite; }
.ov2505 .pulse { animation: ov2505-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2505 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2505" role="img" aria-label="Bits from several subset sums combined with OR">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3].map(i=><g key={i}><rect className="box" x={40+i*60} y="30" width="46" height="30" rx="5" /><text x={63+i*60} y="45">{[1,2,4,8][i]}</text></g>)}
        <rect className="pulse" x="36" y="26" width="236" height="38" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="104">a bit is set if any subset sum has it</text>
      </svg>
      <p className="cap">OR together the sums of every subsequence</p>
    </div>
  )
}
