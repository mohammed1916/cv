const css = `
.ov2575 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2575 svg { width: 100%; max-width: 420px; height: auto; }
.ov2575 .box { fill: var(--surface2); stroke: var(--border); }
.ov2575 .hi { fill: var(--primary); opacity: 0.35; }
.ov2575 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2575 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2575 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2575-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2575-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2575 .move { animation: ov2575-a 4s ease-in-out infinite; }
.ov2575 .pulse { animation: ov2575-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2575 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2575" role="img" aria-label="Digit prefixes marked 1 or 0 by divisibility">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["9","8","1","6"].map((d,i)=><g key={i}><rect className={i===1||i===3?"hi":"box"} x={40+i*58} y="30" width="46" height="34" rx="6" /><text x={63+i*58} y="47">{d}</text><text className="dim" x={63+i*58} y="82">{i===1||i===3?"1":"0"}</text></g>)}
        <text className="dim" x="160" y="118">mark 1 when the prefix is divisible</text>
      </svg>
      <p className="cap">Mark each prefix of a digit string divisible by m</p>
    </div>
  )
}
