const css = `
.ov2618 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2618 svg { width: 100%; max-width: 420px; height: auto; }
.ov2618 .box { fill: var(--surface2); stroke: var(--border); }
.ov2618 .hi { fill: var(--primary); opacity: 0.35; }
.ov2618 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2618 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2618 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2618-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2618-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2618 .move { animation: ov2618-a 4s ease-in-out infinite; }
.ov2618 .pulse { animation: ov2618-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2618 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2618" role="img" aria-label="Prototype chain links checked against a class">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["obj","Base","Object"].map((n,i)=><g key={n}><rect className={i===1?"hi":"box"} x={30+i*96} y="40" width="76" height="34" rx="6" /><text x={68+i*96} y="57">{n}</text>{i<2&&<text className="pulse" x={122+i*96} y="57">→</text>}</g>)}
        <text className="dim" x="160" y="108">walk up the chain looking for the class</text>
      </svg>
      <p className="cap">Decide if a value is an instance of a class by walking its chain</p>
    </div>
  )
}
