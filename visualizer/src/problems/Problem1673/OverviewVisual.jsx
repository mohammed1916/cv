const css = `
.ov1673-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1673-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1673-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1673-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1673-d { opacity: .35; }
.ov1673-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1673-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1673-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1673-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1673-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1673-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1673-root * { animation: none !important; } }
@keyframes ov1673-in { 0% { opacity: 0; transform: translateY(-10px); } 12% { opacity: 1; transform: none; } 80% { opacity: 1; } 100% { opacity: .25; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1673-root" role="img" aria-label={"Keep k digits forming the smallest sequence in order."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 142" aria-hidden="true">
        <g style={{ animation: "ov1673-in 4.8s ease-out 0.0s infinite both" }}>
          <rect className={"ov1673-h"} x={110} y={16} width={140} height={26} rx={6} />
          <text className={"ov1673-tx"} x={180} y={29}>{"2"}</text>
        </g>
        <g style={{ animation: "ov1673-in 4.8s ease-out 0.6s infinite both" }}>
          <rect className={"ov1673-h"} x={110} y={48} width={140} height={26} rx={6} />
          <text className={"ov1673-tx"} x={180} y={61}>{"3"}</text>
        </g>
        <g style={{ animation: "ov1673-in 4.8s ease-out 1.2s infinite both" }}>
          <rect className={"ov1673-h"} x={110} y={80} width={140} height={26} rx={6} />
          <text className={"ov1673-tx"} x={180} y={93}>{"5"}</text>
        </g>
        <text className={"ov1673-lb"} x={180} y={132}>{"pop 5 if a smaller digit is coming"}</text>
      </svg>
      <p className="ov1673-cap"><b>Goal:</b> {"Keep k digits forming the smallest sequence in order."}</p>
      <p className="ov1673-cap"><b>Step:</b> {"Pop larger tops while enough digits remain."}</p>
    </div>
  )
}
