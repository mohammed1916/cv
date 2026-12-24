const css = `
.ov1882-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1882-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1882-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1882-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1882-d { opacity: .35; }
.ov1882-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1882-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1882-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1882-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1882-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1882-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1882-root * { animation: none !important; } }
@keyframes ov1882-f0 { 0%, 0.0% { opacity: .4; } 1.0%, 32.3% { opacity: 1; } 34.3%, 100% { opacity: .4; } }
@keyframes ov1882-f1 { 0%, 32.3% { opacity: .4; } 34.3%, 65.7% { opacity: 1; } 67.7%, 100% { opacity: .4; } }
@keyframes ov1882-f2 { 0%, 65.7% { opacity: .4; } 67.7%, 99.0% { opacity: 1; } 100.0%, 100% { opacity: .4; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1882-root" role="img" aria-label={"Assign each task to a free server."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 120" aria-hidden="true">
        <rect className={"ov1882-h"} x={17.0} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1882-f0 4.2s linear infinite" }} />
        <text className={"ov1882-tx"} x={66.7} y={70.0} fontSize={11}>{"task arrives"}</text>
        <line className={"ov1882-ln"} x1={118.3} y1={70.0} x2={128.3} y2={70.0} />
        <rect className={"ov1882-h"} x={130.3} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1882-f1 4.2s linear infinite" }} />
        <text className={"ov1882-tx"} x={180.0} y={63.0} fontSize={11}>{"pick free"}</text>
        <text className={"ov1882-tx"} x={180.0} y={77.0} fontSize={11}>{"server"}</text>
        <line className={"ov1882-ln"} x1={231.7} y1={70.0} x2={241.7} y2={70.0} />
        <rect className={"ov1882-h"} x={243.7} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1882-f2 4.2s linear infinite" }} />
        <text className={"ov1882-tx"} x={293.3} y={63.0} fontSize={11}>{"lowest weight"}</text>
        <text className={"ov1882-tx"} x={293.3} y={77.0} fontSize={11}>{"then index"}</text>
      </svg>
      <p className="ov1882-cap"><b>Goal:</b> {"Assign each task to a free server."}</p>
      <p className="ov1882-cap"><b>Step:</b> {"Queue the task if no server is free."}</p>
    </div>
  )
}
