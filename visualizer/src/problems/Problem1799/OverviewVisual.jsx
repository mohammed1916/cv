const css = `
.ov1799-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1799-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1799-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1799-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1799-d { opacity: .35; }
.ov1799-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1799-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1799-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1799-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1799-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1799-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1799-root * { animation: none !important; } }
@keyframes ov1799-f0 { 0%, 0.0% { opacity: .4; } 1.0%, 32.3% { opacity: 1; } 34.3%, 100% { opacity: .4; } }
@keyframes ov1799-f1 { 0%, 32.3% { opacity: .4; } 34.3%, 65.7% { opacity: 1; } 67.7%, 100% { opacity: .4; } }
@keyframes ov1799-f2 { 0%, 65.7% { opacity: .4; } 67.7%, 99.0% { opacity: 1; } 100.0%, 100% { opacity: .4; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1799-root" role="img" aria-label={"Maximise score pairing values by gcd."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 120" aria-hidden="true">
        <rect className={"ov1799-h"} x={17.0} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1799-f0 4.2s linear infinite" }} />
        <text className={"ov1799-tx"} x={66.7} y={70.0} fontSize={11}>{"pair values"}</text>
        <line className={"ov1799-ln"} x1={118.3} y1={70.0} x2={128.3} y2={70.0} />
        <rect className={"ov1799-h"} x={130.3} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1799-f1 4.2s linear infinite" }} />
        <text className={"ov1799-tx"} x={180.0} y={63.0} fontSize={11}>{"multiply by"}</text>
        <text className={"ov1799-tx"} x={180.0} y={77.0} fontSize={11}>{"operation index"}</text>
        <line className={"ov1799-ln"} x1={231.7} y1={70.0} x2={241.7} y2={70.0} />
        <rect className={"ov1799-h"} x={243.7} y={40} width={99.3} height={60} rx={8} style={{ animation: "ov1799-f2 4.2s linear infinite" }} />
        <text className={"ov1799-tx"} x={293.3} y={63.0} fontSize={11}>{"use each"}</text>
        <text className={"ov1799-tx"} x={293.3} y={77.0} fontSize={11}>{"value once"}</text>
      </svg>
      <p className="ov1799-cap"><b>Goal:</b> {"Maximise score pairing values by gcd."}</p>
      <p className="ov1799-cap"><b>Step:</b> {"Pair values, then weight by the operation index."}</p>
    </div>
  )
}
