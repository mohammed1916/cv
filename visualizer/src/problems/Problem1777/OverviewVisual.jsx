const css = `
.ov1777-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1777-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1777-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1777-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1777-d { opacity: .35; }
.ov1777-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1777-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1777-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1777-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1777-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1777-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1777-root * { animation: none !important; } }
@keyframes ov1777-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1777-root" role="img" aria-label={"One column per store, NULL where a price is missing."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1777-c"} x={8.0} y={14} width={52.7} height={22} />
        <text className={"ov1777-tx"} x={34.3} y={25.0} fontSize={11}>{"product"}</text>
        <rect className={"ov1777-c"} x={60.7} y={14} width={52.7} height={22} />
        <text className={"ov1777-tx"} x={87.0} y={25.0} fontSize={11}>{"store"}</text>
        <rect className={"ov1777-c"} x={113.3} y={14} width={52.7} height={22} />
        <text className={"ov1777-tx"} x={139.7} y={25.0} fontSize={11}>{"price"}</text>
        <g>
          <rect className={"ov1777-c"} x={8.0} y={36} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={34.3} y={47.0} fontSize={11}>{"p1"}</text>
          <rect className={"ov1777-c"} x={60.7} y={36} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={87.0} y={47.0} fontSize={11}>{"s1"}</text>
          <rect className={"ov1777-c"} x={113.3} y={36} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={139.7} y={47.0} fontSize={11}>{"5"}</text>
        </g>
        <g>
          <rect className={"ov1777-c"} x={8.0} y={58} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={34.3} y={69.0} fontSize={11}>{"p1"}</text>
          <rect className={"ov1777-c"} x={60.7} y={58} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={87.0} y={69.0} fontSize={11}>{"s2"}</text>
          <rect className={"ov1777-c"} x={113.3} y={58} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={139.7} y={69.0} fontSize={11}>{"7"}</text>
        </g>
        <text className={"ov1777-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1777-c"} x={194.0} y={14} width={52.7} height={22} />
        <text className={"ov1777-tx"} x={220.3} y={25.0} fontSize={11}>{"product"}</text>
        <rect className={"ov1777-c"} x={246.7} y={14} width={52.7} height={22} />
        <text className={"ov1777-tx"} x={273.0} y={25.0} fontSize={11}>{"s1"}</text>
        <rect className={"ov1777-c"} x={299.3} y={14} width={52.7} height={22} />
        <text className={"ov1777-tx"} x={325.7} y={25.0} fontSize={11}>{"s2"}</text>
        <g style={{ animation: "ov1777-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1777-c"} x={194.0} y={36} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={220.3} y={47.0} fontSize={11}>{"p1"}</text>
          <rect className={"ov1777-c"} x={246.7} y={36} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={273.0} y={47.0} fontSize={11}>{"5"}</text>
          <rect className={"ov1777-c"} x={299.3} y={36} width={52.7} height={22} />
          <text className={"ov1777-tx"} x={325.7} y={47.0} fontSize={11}>{"7"}</text>
        </g>
      </svg>
      <p className="ov1777-cap"><b>Goal:</b> {"One column per store, NULL where a price is missing."}</p>
      <p className="ov1777-cap"><b>Step:</b> {"Pivot rows into columns by store."}</p>
    </div>
  )
}
