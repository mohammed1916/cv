const css = `
.ov1809-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1809-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1809-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1809-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1809-d { opacity: .35; }
.ov1809-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1809-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1809-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1809-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1809-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1809-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1809-root * { animation: none !important; } }
@keyframes ov1809-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1809-root" role="img" aria-label={"Keep sessions with no ad from the same customer inside."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 72" aria-hidden="true">
        <rect className={"ov1809-c"} x={8.0} y={14} width={39.5} height={22} />
        <text className={"ov1809-tx"} x={27.8} y={25.0} fontSize={11}>{"session"}</text>
        <rect className={"ov1809-c"} x={47.5} y={14} width={39.5} height={22} />
        <text className={"ov1809-tx"} x={67.2} y={25.0} fontSize={11}>{"customer"}</text>
        <rect className={"ov1809-c"} x={87.0} y={14} width={39.5} height={22} />
        <text className={"ov1809-tx"} x={106.8} y={25.0} fontSize={11}>{"start"}</text>
        <rect className={"ov1809-c"} x={126.5} y={14} width={39.5} height={22} />
        <text className={"ov1809-tx"} x={146.2} y={25.0} fontSize={11}>{"end"}</text>
        <g>
          <rect className={"ov1809-c"} x={8.0} y={36} width={39.5} height={22} />
          <text className={"ov1809-tx"} x={27.8} y={47.0} fontSize={11}>{"s1"}</text>
          <rect className={"ov1809-c"} x={47.5} y={36} width={39.5} height={22} />
          <text className={"ov1809-tx"} x={67.2} y={47.0} fontSize={11}>{"c1"}</text>
          <rect className={"ov1809-c"} x={87.0} y={36} width={39.5} height={22} />
          <text className={"ov1809-tx"} x={106.8} y={47.0} fontSize={11}>{"1"}</text>
          <rect className={"ov1809-c"} x={126.5} y={36} width={39.5} height={22} />
          <text className={"ov1809-tx"} x={146.2} y={47.0} fontSize={11}>{"4"}</text>
        </g>
        <text className={"ov1809-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1809-c"} x={194.0} y={14} width={158.0} height={22} />
        <text className={"ov1809-tx"} x={273.0} y={25.0} fontSize={11}>{"session"}</text>
        <g style={{ animation: "ov1809-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1809-c"} x={194.0} y={36} width={158.0} height={22} />
          <text className={"ov1809-tx"} x={273.0} y={47.0} fontSize={11}>{"s1"}</text>
        </g>
      </svg>
      <p className="ov1809-cap"><b>Goal:</b> {"Keep sessions with no ad from the same customer inside."}</p>
      <p className="ov1809-cap"><b>Step:</b> {"Check each ad time against session start and end."}</p>
    </div>
  )
}
