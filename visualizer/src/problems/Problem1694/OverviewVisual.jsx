const css = `
.ov1694-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1694-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1694-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1694-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1694-d { opacity: .35; }
.ov1694-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1694-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1694-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1694-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1694-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1694-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1694-root * { animation: none !important; } }
@keyframes ov1694-f0 { 0%, 0.0% { opacity: .4; } 1.0%, 32.3% { opacity: 1; } 34.3%, 100% { opacity: .4; } }
@keyframes ov1694-f1 { 0%, 32.3% { opacity: .4; } 34.3%, 65.7% { opacity: 1; } 67.7%, 100% { opacity: .4; } }
@keyframes ov1694-f2 { 0%, 65.7% { opacity: .4; } 67.7%, 99.0% { opacity: 1; } 100.0%, 100% { opacity: .4; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1694-root" role="img" aria-label={"Drop separators and regroup the digits."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 120" aria-hidden="true">
        <rect className={"ov1694-h"} x={17.0} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1694-f0 4.2s linear infinite" }} />
        <text className={"ov1694-tx"} x={66.7} y={70.0} fontSize={11}>{"digits only"}</text>
        <line className={"ov1694-ln"} x1={118.3} y1={70.0} x2={128.3} y2={70.0} />
        <rect className={"ov1694-h"} x={130.3} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1694-f1 4.2s linear infinite" }} />
        <text className={"ov1694-tx"} x={180.0} y={63.0} fontSize={11}>{"blocks of"}</text>
        <text className={"ov1694-tx"} x={180.0} y={77.0} fontSize={11}>{"3"}</text>
        <line className={"ov1694-ln"} x1={231.7} y1={70.0} x2={241.7} y2={70.0} />
        <rect className={"ov1694-h"} x={243.7} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1694-f2 4.2s linear infinite" }} />
        <text className={"ov1694-tx"} x={293.3} y={63.0} fontSize={11}>{"last block 2"}</text>
        <text className={"ov1694-tx"} x={293.3} y={77.0} fontSize={11}>{"or 4"}</text>
      </svg>
      <p className="ov1694-cap"><b>Goal:</b> {"Drop separators and regroup the digits."}</p>
      <p className="ov1694-cap"><b>Step:</b> {"Take blocks of three, adjusting the final blocks."}</p>
    </div>
  )
}
