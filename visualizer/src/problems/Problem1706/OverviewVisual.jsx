const css = `
.ov1706-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1706-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1706-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1706-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1706-d { opacity: .35; }
.ov1706-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1706-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1706-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1706-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1706-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1706-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1706-root * { animation: none !important; } }
@keyframes ov1706-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(44.0px, 50.0px); } 66.7% { transform: translate(88.0px, 100.0px); } 100% { transform: translate(0px, 0px); } }
.ov1706-tr0 { animation: ov1706-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1706-root" role="img" aria-label={"Drop a ball; report the exit column or -1."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <rect className={"ov1706-c"} x={92.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={111.0} y={33.0} fontSize={13}>{"/"}</text>
        <rect className={"ov1706-h"} x={136.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={155.0} y={33.0} fontSize={13}>{"\\"}</text>
        <rect className={"ov1706-c"} x={180.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={199.0} y={33.0} fontSize={13}>{"/"}</text>
        <rect className={"ov1706-c"} x={224.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={243.0} y={33.0} fontSize={13}>{"\\"}</text>
        <rect className={"ov1706-c"} x={92.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={111.0} y={83.0} fontSize={13}>{"\\"}</text>
        <rect className={"ov1706-c"} x={136.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={155.0} y={83.0} fontSize={13}>{"/"}</text>
        <rect className={"ov1706-c"} x={180.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={199.0} y={83.0} fontSize={13}>{"\\"}</text>
        <rect className={"ov1706-c"} x={224.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={243.0} y={83.0} fontSize={13}>{"/"}</text>
        <rect className={"ov1706-c"} x={92.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={111.0} y={133.0} fontSize={13}>{"/"}</text>
        <rect className={"ov1706-c"} x={136.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={155.0} y={133.0} fontSize={13}>{"\\"}</text>
        <rect className={"ov1706-c"} x={180.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={199.0} y={133.0} fontSize={13}>{"/"}</text>
        <rect className={"ov1706-c"} x={224.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1706-tx"} x={243.0} y={133.0} fontSize={13}>{"\\"}</text>
        <rect className={"ov1706-tr"} x={133.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1706-cap"><b>Goal:</b> {"Drop a ball; report the exit column or -1."}</p>
      <p className="ov1706-cap"><b>Step:</b> {"Each deflector sends the ball left or right."}</p>
    </div>
  )
}
