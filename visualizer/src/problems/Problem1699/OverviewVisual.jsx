const css = `
.ov1699-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1699-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1699-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1699-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1699-d { opacity: .35; }
.ov1699-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1699-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1699-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1699-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1699-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1699-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1699-root * { animation: none !important; } }
@keyframes ov1699-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1699-root" role="img" aria-label={"Count calls for each unordered pair."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1699-c"} x={8.0} y={14} width={52.7} height={22} />
        <text className={"ov1699-tx"} x={34.3} y={25.0} fontSize={11}>{"from"}</text>
        <rect className={"ov1699-c"} x={60.7} y={14} width={52.7} height={22} />
        <text className={"ov1699-tx"} x={87.0} y={25.0} fontSize={11}>{"to"}</text>
        <rect className={"ov1699-c"} x={113.3} y={14} width={52.7} height={22} />
        <text className={"ov1699-tx"} x={139.7} y={25.0} fontSize={11}>{"mins"}</text>
        <g>
          <rect className={"ov1699-c"} x={8.0} y={36} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={34.3} y={47.0} fontSize={11}>{"1"}</text>
          <rect className={"ov1699-c"} x={60.7} y={36} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={87.0} y={47.0} fontSize={11}>{"2"}</text>
          <rect className={"ov1699-c"} x={113.3} y={36} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={139.7} y={47.0} fontSize={11}>{"30"}</text>
        </g>
        <g>
          <rect className={"ov1699-c"} x={8.0} y={58} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={34.3} y={69.0} fontSize={11}>{"2"}</text>
          <rect className={"ov1699-c"} x={60.7} y={58} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={87.0} y={69.0} fontSize={11}>{"1"}</text>
          <rect className={"ov1699-c"} x={113.3} y={58} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={139.7} y={69.0} fontSize={11}>{"10"}</text>
        </g>
        <text className={"ov1699-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1699-c"} x={194.0} y={14} width={52.7} height={22} />
        <text className={"ov1699-tx"} x={220.3} y={25.0} fontSize={11}>{"pair"}</text>
        <rect className={"ov1699-c"} x={246.7} y={14} width={52.7} height={22} />
        <text className={"ov1699-tx"} x={273.0} y={25.0} fontSize={11}>{"calls"}</text>
        <rect className={"ov1699-c"} x={299.3} y={14} width={52.7} height={22} />
        <text className={"ov1699-tx"} x={325.7} y={25.0} fontSize={11}>{"total"}</text>
        <g style={{ animation: "ov1699-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1699-c"} x={194.0} y={36} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={220.3} y={47.0} fontSize={11}>{"1-2"}</text>
          <rect className={"ov1699-c"} x={246.7} y={36} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={273.0} y={47.0} fontSize={11}>{"2"}</text>
          <rect className={"ov1699-c"} x={299.3} y={36} width={52.7} height={22} />
          <text className={"ov1699-tx"} x={325.7} y={47.0} fontSize={11}>{"40"}</text>
        </g>
      </svg>
      <p className="ov1699-cap"><b>Goal:</b> {"Count calls for each unordered pair."}</p>
      <p className="ov1699-cap"><b>Step:</b> {"Treat (a,b) and (b,a) as the same pair."}</p>
    </div>
  )
}
