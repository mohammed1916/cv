const css = `
.ov1677-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1677-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1677-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1677-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1677-d { opacity: .35; }
.ov1677-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1677-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1677-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1677-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1677-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1677-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1677-root * { animation: none !important; } }
@keyframes ov1677-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1677-root" role="img" aria-label={"Keep every product, even with no invoices."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1677-c"} x={8.0} y={14} width={79.0} height={22} />
        <text className={"ov1677-tx"} x={47.5} y={25.0} fontSize={11}>{"product"}</text>
        <rect className={"ov1677-c"} x={87.0} y={14} width={79.0} height={22} />
        <text className={"ov1677-tx"} x={126.5} y={25.0} fontSize={11}>{"id"}</text>
        <g>
          <rect className={"ov1677-c"} x={8.0} y={36} width={79.0} height={22} />
          <text className={"ov1677-tx"} x={47.5} y={47.0} fontSize={11}>{"A"}</text>
          <rect className={"ov1677-c"} x={87.0} y={36} width={79.0} height={22} />
          <text className={"ov1677-tx"} x={126.5} y={47.0} fontSize={11}>{"1"}</text>
        </g>
        <g>
          <rect className={"ov1677-c"} x={8.0} y={58} width={79.0} height={22} />
          <text className={"ov1677-tx"} x={47.5} y={69.0} fontSize={11}>{"B"}</text>
          <rect className={"ov1677-c"} x={87.0} y={58} width={79.0} height={22} />
          <text className={"ov1677-tx"} x={126.5} y={69.0} fontSize={11}>{"2"}</text>
        </g>
        <text className={"ov1677-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1677-c"} x={194.0} y={14} width={79.0} height={22} />
        <text className={"ov1677-tx"} x={233.5} y={25.0} fontSize={11}>{"product"}</text>
        <rect className={"ov1677-c"} x={273.0} y={14} width={79.0} height={22} />
        <text className={"ov1677-tx"} x={312.5} y={25.0} fontSize={11}>{"total"}</text>
        <g style={{ animation: "ov1677-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1677-c"} x={194.0} y={36} width={79.0} height={22} />
          <text className={"ov1677-tx"} x={233.5} y={47.0} fontSize={11}>{"A"}</text>
          <rect className={"ov1677-c"} x={273.0} y={36} width={79.0} height={22} />
          <text className={"ov1677-tx"} x={312.5} y={47.0} fontSize={11}>{"30"}</text>
        </g>
        <g style={{ animation: "ov1677-fade 4s ease-in-out 1.1s infinite both" }}>
          <rect className={"ov1677-c"} x={194.0} y={58} width={79.0} height={22} />
          <text className={"ov1677-tx"} x={233.5} y={69.0} fontSize={11}>{"B"}</text>
          <rect className={"ov1677-c"} x={273.0} y={58} width={79.0} height={22} />
          <text className={"ov1677-tx"} x={312.5} y={69.0} fontSize={11}>{"0"}</text>
        </g>
      </svg>
      <p className="ov1677-cap"><b>Goal:</b> {"Keep every product, even with no invoices."}</p>
      <p className="ov1677-cap"><b>Step:</b> {"Left join, sum the invoices, and use 0 when empty."}</p>
    </div>
  )
}
