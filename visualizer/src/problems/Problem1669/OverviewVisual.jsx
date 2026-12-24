const css = `
.ov1669-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1669-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1669-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1669-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1669-d { opacity: .35; }
.ov1669-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1669-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1669-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1669-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1669-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1669-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1669-root * { animation: none !important; } }
@keyframes ov1669-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 20.0% { transform: translate(-44.0px, 50.0px); } 40.0% { transform: translate(0.0px, 50.0px); } 60.0% { transform: translate(44.0px, 50.0px); } 80.0% { transform: translate(132.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1669-tr0 { animation: ov1669-tr0 7.6s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1669-root" role="img" aria-label={"Cut out nodes a to b of list1."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1669-lbl"} x={69.0} y={33.0}>{"list1"}</text>
        <rect className={"ov1669-c"} x={77.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={96.0} y={33.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1669-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={140.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1669-c ov1669-d"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={184.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1669-c ov1669-d"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={228.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1669-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={272.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1669-c"} x={297.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={316.0} y={33.0} fontSize={13}>{"5"}</text>
        <text className={"ov1669-lbl"} x={69.0} y={83.0}>{"list2"}</text>
        <rect className={"ov1669-c"} x={77.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={96.0} y={83.0} fontSize={13}>{"10"}</text>
        <rect className={"ov1669-c"} x={121.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={140.0} y={83.0} fontSize={13}>{"11"}</text>
        <rect className={"ov1669-c"} x={165.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1669-tx"} x={184.0} y={83.0} fontSize={13}>{"12"}</text>
        <rect className={"ov1669-tr"} x={118.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1669-cap"><b>Goal:</b> {"Cut out nodes a to b of list1."}</p>
      <p className="ov1669-cap"><b>Step:</b> {"Splice list2 into the gap, then reconnect the tail."}</p>
    </div>
  )
}
