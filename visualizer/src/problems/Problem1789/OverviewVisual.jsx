const css = `
.ov1789-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1789-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1789-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1789-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1789-d { opacity: .35; }
.ov1789-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1789-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1789-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1789-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1789-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1789-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1789-root * { animation: none !important; } }
@keyframes ov1789-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1789-root" role="img" aria-label={"One primary department per employee."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1789-c"} x={8.0} y={14} width={52.7} height={22} />
        <text className={"ov1789-tx"} x={34.3} y={25.0} fontSize={11}>{"employee"}</text>
        <rect className={"ov1789-c"} x={60.7} y={14} width={52.7} height={22} />
        <text className={"ov1789-tx"} x={87.0} y={25.0} fontSize={11}>{"dept"}</text>
        <rect className={"ov1789-c"} x={113.3} y={14} width={52.7} height={22} />
        <text className={"ov1789-tx"} x={139.7} y={25.0} fontSize={11}>{"primary"}</text>
        <g>
          <rect className={"ov1789-c"} x={8.0} y={36} width={52.7} height={22} />
          <text className={"ov1789-tx"} x={34.3} y={47.0} fontSize={11}>{"e1"}</text>
          <rect className={"ov1789-c"} x={60.7} y={36} width={52.7} height={22} />
          <text className={"ov1789-tx"} x={87.0} y={47.0} fontSize={11}>{"d1"}</text>
          <rect className={"ov1789-c"} x={113.3} y={36} width={52.7} height={22} />
          <text className={"ov1789-tx"} x={139.7} y={47.0} fontSize={11}>{"N"}</text>
        </g>
        <g>
          <rect className={"ov1789-c"} x={8.0} y={58} width={52.7} height={22} />
          <text className={"ov1789-tx"} x={34.3} y={69.0} fontSize={11}>{"e1"}</text>
          <rect className={"ov1789-c"} x={60.7} y={58} width={52.7} height={22} />
          <text className={"ov1789-tx"} x={87.0} y={69.0} fontSize={11}>{"d2"}</text>
          <rect className={"ov1789-c"} x={113.3} y={58} width={52.7} height={22} />
          <text className={"ov1789-tx"} x={139.7} y={69.0} fontSize={11}>{"Y"}</text>
        </g>
        <text className={"ov1789-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1789-c"} x={194.0} y={14} width={79.0} height={22} />
        <text className={"ov1789-tx"} x={233.5} y={25.0} fontSize={11}>{"employee"}</text>
        <rect className={"ov1789-c"} x={273.0} y={14} width={79.0} height={22} />
        <text className={"ov1789-tx"} x={312.5} y={25.0} fontSize={11}>{"dept"}</text>
        <g style={{ animation: "ov1789-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1789-c"} x={194.0} y={36} width={79.0} height={22} />
          <text className={"ov1789-tx"} x={233.5} y={47.0} fontSize={11}>{"e1"}</text>
          <rect className={"ov1789-c"} x={273.0} y={36} width={79.0} height={22} />
          <text className={"ov1789-tx"} x={312.5} y={47.0} fontSize={11}>{"d2"}</text>
        </g>
      </svg>
      <p className="ov1789-cap"><b>Goal:</b> {"One primary department per employee."}</p>
      <p className="ov1789-cap"><b>Step:</b> {"Use the flagged row, or the only row for that employee."}</p>
    </div>
  )
}
