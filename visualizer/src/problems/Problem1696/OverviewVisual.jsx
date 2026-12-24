const css = `
.ov1696-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1696-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1696-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1696-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1696-d { opacity: .35; }
.ov1696-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1696-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1696-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1696-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1696-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1696-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1696-root * { animation: none !important; } }
@keyframes ov1696-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(132.0px, 0.0px); } 66.7% { transform: translate(220.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1696-tr0 { animation: ov1696-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1696-root" role="img" aria-label={"Jump up to k ahead and maximise total score."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1696-lbl"} x={69.0} y={33.0}>{"score"}</text>
        <rect className={"ov1696-c"} x={77.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1696-tx"} x={96.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1696-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1696-tx"} x={140.0} y={33.0} fontSize={13}>{"-1"}</text>
        <rect className={"ov1696-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1696-tx"} x={184.0} y={33.0} fontSize={13}>{"-2"}</text>
        <rect className={"ov1696-h"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1696-tx"} x={228.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1696-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1696-tx"} x={272.0} y={33.0} fontSize={13}>{"-7"}</text>
        <rect className={"ov1696-c"} x={297.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1696-tx"} x={316.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1696-tr"} x={74.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1696-cap"><b>Goal:</b> {"Jump up to k ahead and maximise total score."}</p>
      <p className="ov1696-cap"><b>Step:</b> {"Keep the best score inside the last k window."}</p>
    </div>
  )
}
