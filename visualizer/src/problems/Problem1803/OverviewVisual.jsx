const css = `
.ov1803-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1803-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1803-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1803-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1803-d { opacity: .35; }
.ov1803-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1803-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1803-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1803-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1803-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1803-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1803-root * { animation: none !important; } }
@keyframes ov1803-f0 { 0%, 0.0% { opacity: .4; } 1.0%, 32.3% { opacity: 1; } 34.3%, 100% { opacity: .4; } }
@keyframes ov1803-f1 { 0%, 32.3% { opacity: .4; } 34.3%, 65.7% { opacity: 1; } 67.7%, 100% { opacity: .4; } }
@keyframes ov1803-f2 { 0%, 65.7% { opacity: .4; } 67.7%, 99.0% { opacity: 1; } 100.0%, 100% { opacity: .4; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1803-root" role="img" aria-label={"Count pairs whose xor lies in a range."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 120" aria-hidden="true">
        <rect className={"ov1803-h"} x={17.0} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1803-f0 4.2s linear infinite" }} />
        <text className={"ov1803-tx"} x={66.7} y={63.0} fontSize={11}>{"insert earlier values"}</text>
        <text className={"ov1803-tx"} x={66.7} y={77.0} fontSize={11}>{"in a trie"}</text>
        <line className={"ov1803-ln"} x1={118.3} y1={70.0} x2={128.3} y2={70.0} />
        <rect className={"ov1803-h"} x={130.3} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1803-f1 4.2s linear infinite" }} />
        <text className={"ov1803-tx"} x={180.0} y={63.0} fontSize={11}>{"count xor"}</text>
        <text className={"ov1803-tx"} x={180.0} y={77.0} fontSize={11}>{"below high"}</text>
        <line className={"ov1803-ln"} x1={231.7} y1={70.0} x2={241.7} y2={70.0} />
        <rect className={"ov1803-h"} x={243.7} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1803-f2 4.2s linear infinite" }} />
        <text className={"ov1803-tx"} x={293.3} y={63.0} fontSize={11}>{"subtract count"}</text>
        <text className={"ov1803-tx"} x={293.3} y={77.0} fontSize={11}>{"below low"}</text>
      </svg>
      <p className="ov1803-cap"><b>Goal:</b> {"Count pairs whose xor lies in a range."}</p>
      <p className="ov1803-cap"><b>Step:</b> {"Walk bits, comparing with the limit."}</p>
    </div>
  )
}
