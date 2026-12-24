const css = `
.ov1853-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1853-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1853-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1853-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1853-d { opacity: .35; }
.ov1853-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1853-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1853-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1853-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1853-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1853-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1853-root * { animation: none !important; } }
@keyframes ov1853-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1853-root" role="img" aria-label={"Rewrite each date in a new format."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 72" aria-hidden="true">
        <rect className={"ov1853-c"} x={8.0} y={14} width={158.0} height={22} />
        <text className={"ov1853-tx"} x={87.0} y={25.0} fontSize={11}>{"date"}</text>
        <g>
          <rect className={"ov1853-c"} x={8.0} y={36} width={158.0} height={22} />
          <text className={"ov1853-tx"} x={87.0} y={47.0} fontSize={11}>{"1 Jan 2020"}</text>
        </g>
        <text className={"ov1853-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1853-c"} x={194.0} y={14} width={39.5} height={22} />
        <text className={"ov1853-tx"} x={213.8} y={25.0} fontSize={11}>{"weekday"}</text>
        <rect className={"ov1853-c"} x={233.5} y={14} width={39.5} height={22} />
        <text className={"ov1853-tx"} x={253.2} y={25.0} fontSize={11}>{"month"}</text>
        <rect className={"ov1853-c"} x={273.0} y={14} width={39.5} height={22} />
        <text className={"ov1853-tx"} x={292.8} y={25.0} fontSize={11}>{"day"}</text>
        <rect className={"ov1853-c"} x={312.5} y={14} width={39.5} height={22} />
        <text className={"ov1853-tx"} x={332.2} y={25.0} fontSize={11}>{"year"}</text>
        <g style={{ animation: "ov1853-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1853-c"} x={194.0} y={36} width={39.5} height={22} />
          <text className={"ov1853-tx"} x={213.8} y={47.0} fontSize={11}>{"Wed"}</text>
          <rect className={"ov1853-c"} x={233.5} y={36} width={39.5} height={22} />
          <text className={"ov1853-tx"} x={253.2} y={47.0} fontSize={11}>{"Jan"}</text>
          <rect className={"ov1853-c"} x={273.0} y={36} width={39.5} height={22} />
          <text className={"ov1853-tx"} x={292.8} y={47.0} fontSize={11}>{"1"}</text>
          <rect className={"ov1853-c"} x={312.5} y={36} width={39.5} height={22} />
          <text className={"ov1853-tx"} x={332.2} y={47.0} fontSize={11}>{"2020"}</text>
        </g>
      </svg>
      <p className="ov1853-cap"><b>Goal:</b> {"Rewrite each date in a new format."}</p>
      <p className="ov1853-cap"><b>Step:</b> {"Read the parts, then join in the fixed order."}</p>
    </div>
  )
}
