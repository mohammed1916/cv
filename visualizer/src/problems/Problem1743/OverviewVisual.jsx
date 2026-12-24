const css = `
.ov1743-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1743-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1743-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1743-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1743-d { opacity: .35; }
.ov1743-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1743-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1743-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1743-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1743-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1743-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1743-root * { animation: none !important; } }
@keyframes ov1743-f0 { 0%, 0.0% { opacity: .4; } 1.0%, 24.0% { opacity: 1; } 26.0%, 100% { opacity: .4; } }
@keyframes ov1743-f1 { 0%, 24.0% { opacity: .4; } 26.0%, 49.0% { opacity: 1; } 51.0%, 100% { opacity: .4; } }
@keyframes ov1743-f2 { 0%, 49.0% { opacity: .4; } 51.0%, 74.0% { opacity: 1; } 76.0%, 100% { opacity: .4; } }
@keyframes ov1743-f3 { 0%, 74.0% { opacity: .4; } 76.0%, 99.0% { opacity: 1; } 100.0%, 100% { opacity: .4; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1743-root" role="img" aria-label={"Rebuild an array from unordered adjacent pairs."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 120" aria-hidden="true">
        <rect className={"ov1743-h"} x={17.0} y={40} width={71.0} height={60} rx={8} style={{ animation: "ov1743-f0 4.2s linear infinite" }} />
        <text className={"ov1743-tx"} x={52.5} y={70.0} fontSize={11}>{"pair 1-2"}</text>
        <line className={"ov1743-ln"} x1={90.0} y1={70.0} x2={100.0} y2={70.0} />
        <rect className={"ov1743-h"} x={102.0} y={40} width={71.0} height={60} rx={8} style={{ animation: "ov1743-f1 4.2s linear infinite" }} />
        <text className={"ov1743-tx"} x={137.5} y={70.0} fontSize={11}>{"pair 2-3"}</text>
        <line className={"ov1743-ln"} x1={175.0} y1={70.0} x2={185.0} y2={70.0} />
        <rect className={"ov1743-h"} x={187.0} y={40} width={71.0} height={60} rx={8} style={{ animation: "ov1743-f2 4.2s linear infinite" }} />
        <text className={"ov1743-tx"} x={222.5} y={70.0} fontSize={11}>{"pair 3-4"}</text>
        <line className={"ov1743-ln"} x1={260.0} y1={70.0} x2={270.0} y2={70.0} />
        <rect className={"ov1743-h"} x={272.0} y={40} width={71.0} height={60} rx={8} style={{ animation: "ov1743-f3 4.2s linear infinite" }} />
        <text className={"ov1743-tx"} x={307.5} y={63.0} fontSize={11}>{"read in"}</text>
        <text className={"ov1743-tx"} x={307.5} y={77.0} fontSize={11}>{"order"}</text>
      </svg>
      <p className="ov1743-cap"><b>Goal:</b> {"Rebuild an array from unordered adjacent pairs."}</p>
      <p className="ov1743-cap"><b>Step:</b> {"Chain pairs that share a value."}</p>
    </div>
  )
}
