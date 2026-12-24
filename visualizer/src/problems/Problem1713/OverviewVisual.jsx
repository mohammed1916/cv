const css = `
.ov1713-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1713-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1713-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1713-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1713-d { opacity: .35; }
.ov1713-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1713-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1713-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1713-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1713-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1713-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1713-root * { animation: none !important; } }
@keyframes ov1713-f0 { 0%, 0.0% { opacity: .4; } 1.0%, 32.3% { opacity: 1; } 34.3%, 100% { opacity: .4; } }
@keyframes ov1713-f1 { 0%, 32.3% { opacity: .4; } 34.3%, 65.7% { opacity: 1; } 67.7%, 100% { opacity: .4; } }
@keyframes ov1713-f2 { 0%, 65.7% { opacity: .4; } 67.7%, 99.0% { opacity: 1; } 100.0%, 100% { opacity: .4; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1713-root" role="img" aria-label={"Fewest inserts so the target becomes a subsequence."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 120" aria-hidden="true">
        <rect className={"ov1713-h"} x={17.0} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1713-f0 4.2s linear infinite" }} />
        <text className={"ov1713-tx"} x={66.7} y={63.0} fontSize={11}>{"map values to"}</text>
        <text className={"ov1713-tx"} x={66.7} y={77.0} fontSize={11}>{"target positions"}</text>
        <line className={"ov1713-ln"} x1={118.3} y1={70.0} x2={128.3} y2={70.0} />
        <rect className={"ov1713-h"} x={130.3} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1713-f1 4.2s linear infinite" }} />
        <text className={"ov1713-tx"} x={180.0} y={63.0} fontSize={11}>{"find longest"}</text>
        <text className={"ov1713-tx"} x={180.0} y={77.0} fontSize={11}>{"increasing run"}</text>
        <line className={"ov1713-ln"} x1={231.7} y1={70.0} x2={241.7} y2={70.0} />
        <rect className={"ov1713-h"} x={243.7} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1713-f2 4.2s linear infinite" }} />
        <text className={"ov1713-tx"} x={293.3} y={63.0} fontSize={11}>{"insert the"}</text>
        <text className={"ov1713-tx"} x={293.3} y={77.0} fontSize={11}>{"rest"}</text>
      </svg>
      <p className="ov1713-cap"><b>Goal:</b> {"Fewest inserts so the target becomes a subsequence."}</p>
      <p className="ov1713-cap"><b>Step:</b> {"Keep the longest run of increasing positions."}</p>
    </div>
  )
}
