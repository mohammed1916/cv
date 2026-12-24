const css = `
.ov1811-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1811-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1811-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1811-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1811-d { opacity: .35; }
.ov1811-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1811-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1811-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1811-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1811-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1811-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1811-root * { animation: none !important; } }
@keyframes ov1811-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1811-root" role="img" aria-label={"Users with three golds or three medals in a row."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 116" aria-hidden="true">
        <rect className={"ov1811-c"} x={8.0} y={14} width={52.7} height={22} />
        <text className={"ov1811-tx"} x={34.3} y={25.0} fontSize={11}>{"user"}</text>
        <rect className={"ov1811-c"} x={60.7} y={14} width={52.7} height={22} />
        <text className={"ov1811-tx"} x={87.0} y={25.0} fontSize={11}>{"contest"}</text>
        <rect className={"ov1811-c"} x={113.3} y={14} width={52.7} height={22} />
        <text className={"ov1811-tx"} x={139.7} y={25.0} fontSize={11}>{"medal"}</text>
        <g>
          <rect className={"ov1811-c"} x={8.0} y={36} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={34.3} y={47.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1811-c"} x={60.7} y={36} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={87.0} y={47.0} fontSize={11}>{"1"}</text>
          <rect className={"ov1811-c"} x={113.3} y={36} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={139.7} y={47.0} fontSize={11}>{"gold"}</text>
        </g>
        <g>
          <rect className={"ov1811-c"} x={8.0} y={58} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={34.3} y={69.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1811-c"} x={60.7} y={58} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={87.0} y={69.0} fontSize={11}>{"2"}</text>
          <rect className={"ov1811-c"} x={113.3} y={58} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={139.7} y={69.0} fontSize={11}>{"gold"}</text>
        </g>
        <g>
          <rect className={"ov1811-c"} x={8.0} y={80} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={34.3} y={91.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1811-c"} x={60.7} y={80} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={87.0} y={91.0} fontSize={11}>{"3"}</text>
          <rect className={"ov1811-c"} x={113.3} y={80} width={52.7} height={22} />
          <text className={"ov1811-tx"} x={139.7} y={91.0} fontSize={11}>{"gold"}</text>
        </g>
        <text className={"ov1811-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1811-c"} x={194.0} y={14} width={158.0} height={22} />
        <text className={"ov1811-tx"} x={273.0} y={25.0} fontSize={11}>{"user"}</text>
        <g style={{ animation: "ov1811-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1811-c"} x={194.0} y={36} width={158.0} height={22} />
          <text className={"ov1811-tx"} x={273.0} y={47.0} fontSize={11}>{"u1"}</text>
        </g>
      </svg>
      <p className="ov1811-cap"><b>Goal:</b> {"Users with three golds or three medals in a row."}</p>
      <p className="ov1811-cap"><b>Step:</b> {"Check golds total and consecutive contests."}</p>
    </div>
  )
}
