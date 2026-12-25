const css = `
.ov2522 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2522 svg { width: 100%; max-width: 420px; height: auto; }
.ov2522 .box { fill: var(--surface2); stroke: var(--border); }
.ov2522 .hi { fill: var(--primary); opacity: 0.35; }
.ov2522 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2522 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2522 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2522-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2522-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2522 .move { animation: ov2522-a 4s ease-in-out infinite; }
.ov2522 .pulse { animation: ov2522-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2522 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2522" role="img" aria-label="Digit string cut into pieces with a cap">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["1","2","0","3","4"].map((d,i)=><g key={i}><rect className="box" x={28+i*52} y="40" width="44" height="36" rx="6" /><text x={50+i*52} y="58">{d}</text></g>)}
        <line x1="132" y1="28" x2="132" y2="88" stroke="var(--primary)" strokeWidth="2" className="pulse" />
        <line x1="236" y1="28" x2="236" y2="88" stroke="var(--primary)" strokeWidth="2" className="pulse" />
        <text className="dim" x="160" y="112">cut where each piece stays under k</text>
      </svg>
      <p className="cap">Split digits into the fewest pieces, each value at most k</p>
    </div>
  )
}
