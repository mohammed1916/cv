const css = `
.ov1773-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1773-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1773-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1773-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1773-d { opacity: .35; }
.ov1773-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1773-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1773-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1773-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1773-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1773-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1773-root * { animation: none !important; } }
@keyframes ov1773-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1773-root" role="img" aria-label={"Count items matching a rule on one field."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1773-c"} x={8.0} y={14} width={52.7} height={22} />
        <text className={"ov1773-tx"} x={34.3} y={25.0} fontSize={11}>{"type"}</text>
        <rect className={"ov1773-c"} x={60.7} y={14} width={52.7} height={22} />
        <text className={"ov1773-tx"} x={87.0} y={25.0} fontSize={11}>{"color"}</text>
        <rect className={"ov1773-c"} x={113.3} y={14} width={52.7} height={22} />
        <text className={"ov1773-tx"} x={139.7} y={25.0} fontSize={11}>{"name"}</text>
        <g>
          <rect className={"ov1773-c"} x={8.0} y={36} width={52.7} height={22} />
          <text className={"ov1773-tx"} x={34.3} y={47.0} fontSize={11}>{"a"}</text>
          <rect className={"ov1773-c"} x={60.7} y={36} width={52.7} height={22} />
          <text className={"ov1773-tx"} x={87.0} y={47.0} fontSize={11}>{"red"}</text>
          <rect className={"ov1773-c"} x={113.3} y={36} width={52.7} height={22} />
          <text className={"ov1773-tx"} x={139.7} y={47.0} fontSize={11}>{"x"}</text>
        </g>
        <g>
          <rect className={"ov1773-c"} x={8.0} y={58} width={52.7} height={22} />
          <text className={"ov1773-tx"} x={34.3} y={69.0} fontSize={11}>{"b"}</text>
          <rect className={"ov1773-c"} x={60.7} y={58} width={52.7} height={22} />
          <text className={"ov1773-tx"} x={87.0} y={69.0} fontSize={11}>{"blue"}</text>
          <rect className={"ov1773-c"} x={113.3} y={58} width={52.7} height={22} />
          <text className={"ov1773-tx"} x={139.7} y={69.0} fontSize={11}>{"y"}</text>
        </g>
        <text className={"ov1773-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1773-c"} x={194.0} y={14} width={158.0} height={22} />
        <text className={"ov1773-tx"} x={273.0} y={25.0} fontSize={11}>{"matches"}</text>
        <g style={{ animation: "ov1773-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1773-c"} x={194.0} y={36} width={158.0} height={22} />
          <text className={"ov1773-tx"} x={273.0} y={47.0} fontSize={11}>{"1"}</text>
        </g>
      </svg>
      <p className="ov1773-cap"><b>Goal:</b> {"Count items matching a rule on one field."}</p>
      <p className="ov1773-cap"><b>Step:</b> {"Compare the chosen field of each item."}</p>
    </div>
  )
}
