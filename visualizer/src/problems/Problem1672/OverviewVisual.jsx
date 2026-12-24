const css = `
.ov1672-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1672-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1672-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1672-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1672-d { opacity: .35; }
.ov1672-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1672-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1672-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1672-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1672-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1672-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1672-root * { animation: none !important; } }
@keyframes ov1672-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1672-tr0 { animation: ov1672-tr0 3.4s linear infinite; }
@keyframes ov1672-tr1 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1672-tr1 { animation: ov1672-tr1 3.4s linear infinite; }
@keyframes ov1672-tr2 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1672-tr2 { animation: ov1672-tr2 3.4s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1672-root" role="img" aria-label={"Find the largest total across one customer row."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <text className={"ov1672-lbl"} x={157.0} y={33.0}>{"C1"}</text>
        <rect className={"ov1672-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1672-tx"} x={184.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1672-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1672-tx"} x={228.0} y={33.0} fontSize={13}>{"7"}</text>
        <text className={"ov1672-lbl"} x={157.0} y={83.0}>{"C2"}</text>
        <rect className={"ov1672-c"} x={165.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1672-tx"} x={184.0} y={83.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1672-c"} x={209.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1672-tx"} x={228.0} y={83.0} fontSize={13}>{"2"}</text>
        <text className={"ov1672-lbl"} x={157.0} y={133.0}>{"C3"}</text>
        <rect className={"ov1672-c"} x={165.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1672-tx"} x={184.0} y={133.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1672-c"} x={209.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1672-tx"} x={228.0} y={133.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1672-tr"} x={162.0} y={11.0} width={44} height={44} rx={8} />
        <rect className={"ov1672-tr"} x={162.0} y={61.0} width={44} height={44} rx={8} />
        <rect className={"ov1672-tr"} x={162.0} y={111.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1672-cap"><b>Goal:</b> {"Find the largest total across one customer row."}</p>
      <p className="ov1672-cap"><b>Step:</b> {"Sum each row and keep the best total."}</p>
    </div>
  )
}
