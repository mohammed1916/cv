const css = `
.ov1848-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1848-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1848-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1848-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1848-d { opacity: .35; }
.ov1848-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1848-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1848-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1848-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1848-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1848-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1848-root * { animation: none !important; } }
@keyframes ov1848-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1848-tr0 { animation: ov1848-tr0 3.4s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1848-root" role="img" aria-label={"Shortest index distance to the target."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1848-lbl"} x={113.0} y={33.0}>{"nums"}</text>
        <rect className={"ov1848-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1848-tx"} x={140.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1848-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1848-tx"} x={184.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1848-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1848-tx"} x={228.0} y={33.0} fontSize={13}>{"7"}</text>
        <rect className={"ov1848-h"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1848-tx"} x={272.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1848-tr"} x={118.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1848-cap"><b>Goal:</b> {"Shortest index distance to the target."}</p>
      <p className="ov1848-cap"><b>Step:</b> {"Compare each occurrence to the start index."}</p>
    </div>
  )
}
