const css = `
.ov1746-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1746-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1746-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1746-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1746-d { opacity: .35; }
.ov1746-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1746-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1746-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1746-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1746-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1746-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1746-root * { animation: none !important; } }
@keyframes ov1746-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(88.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1746-tr0 { animation: ov1746-tr0 3.4s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1746-root" role="img" aria-label={"Square one element to maximise a subarray sum."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1746-lbl"} x={113.0} y={33.0}>{"nums"}</text>
        <rect className={"ov1746-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1746-tx"} x={140.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1746-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1746-tx"} x={184.0} y={33.0} fontSize={13}>{"-3"}</text>
        <rect className={"ov1746-h"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1746-tx"} x={228.0} y={33.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1746-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1746-tx"} x={272.0} y={33.0} fontSize={13}>{"-1"}</text>
        <rect className={"ov1746-tr"} x={118.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1746-cap"><b>Goal:</b> {"Square one element to maximise a subarray sum."}</p>
      <p className="ov1746-cap"><b>Step:</b> {"Track the best sum with and without the square."}</p>
    </div>
  )
}
