const css = `
.ov1711-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1711-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1711-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1711-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1711-d { opacity: .35; }
.ov1711-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1711-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1711-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1711-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1711-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1711-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1711-root * { animation: none !important; } }
@keyframes ov1711-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(88.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1711-tr0 { animation: ov1711-tr0 3.4s linear infinite; }
@keyframes ov1711-tr1 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(88.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1711-tr1 { animation: ov1711-tr1 3.4s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1711-root" role="img" aria-label={"Count pairs whose sum is a power of two."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1711-lbl"} x={113.0} y={33.0}>{"meals"}</text>
        <rect className={"ov1711-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1711-tx"} x={140.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1711-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1711-tx"} x={184.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1711-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1711-tx"} x={228.0} y={33.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1711-h"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1711-tx"} x={272.0} y={33.0} fontSize={13}>{"7"}</text>
        <rect className={"ov1711-tr"} x={162.0} y={11.0} width={44} height={44} rx={8} />
        <rect className={"ov1711-tr"} x={118.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1711-cap"><b>Goal:</b> {"Count pairs whose sum is a power of two."}</p>
      <p className="ov1711-cap"><b>Step:</b> {"Check each power of two against each value."}</p>
    </div>
  )
}
