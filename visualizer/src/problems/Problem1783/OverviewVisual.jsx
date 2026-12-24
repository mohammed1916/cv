const css = `
.ov1783-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1783-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1783-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1783-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1783-d { opacity: .35; }
.ov1783-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1783-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1783-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1783-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1783-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1783-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1783-root * { animation: none !important; } }
@keyframes ov1783-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1783-root" role="img" aria-label={"Players who won more than one title."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 116" aria-hidden="true">
        <rect className={"ov1783-c"} x={8.0} y={14} width={79.0} height={22} />
        <text className={"ov1783-tx"} x={47.5} y={25.0} fontSize={11}>{"player"}</text>
        <rect className={"ov1783-c"} x={87.0} y={14} width={79.0} height={22} />
        <text className={"ov1783-tx"} x={126.5} y={25.0} fontSize={11}>{"win"}</text>
        <g>
          <rect className={"ov1783-c"} x={8.0} y={36} width={79.0} height={22} />
          <text className={"ov1783-tx"} x={47.5} y={47.0} fontSize={11}>{"p1"}</text>
          <rect className={"ov1783-c"} x={87.0} y={36} width={79.0} height={22} />
          <text className={"ov1783-tx"} x={126.5} y={47.0} fontSize={11}>{"A"}</text>
        </g>
        <g>
          <rect className={"ov1783-c"} x={8.0} y={58} width={79.0} height={22} />
          <text className={"ov1783-tx"} x={47.5} y={69.0} fontSize={11}>{"p1"}</text>
          <rect className={"ov1783-c"} x={87.0} y={58} width={79.0} height={22} />
          <text className={"ov1783-tx"} x={126.5} y={69.0} fontSize={11}>{"B"}</text>
        </g>
        <g>
          <rect className={"ov1783-c"} x={8.0} y={80} width={79.0} height={22} />
          <text className={"ov1783-tx"} x={47.5} y={91.0} fontSize={11}>{"p2"}</text>
          <rect className={"ov1783-c"} x={87.0} y={80} width={79.0} height={22} />
          <text className={"ov1783-tx"} x={126.5} y={91.0} fontSize={11}>{"A"}</text>
        </g>
        <text className={"ov1783-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1783-c"} x={194.0} y={14} width={158.0} height={22} />
        <text className={"ov1783-tx"} x={273.0} y={25.0} fontSize={11}>{"player"}</text>
        <g style={{ animation: "ov1783-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1783-c"} x={194.0} y={36} width={158.0} height={22} />
          <text className={"ov1783-tx"} x={273.0} y={47.0} fontSize={11}>{"p1"}</text>
        </g>
      </svg>
      <p className="ov1783-cap"><b>Goal:</b> {"Players who won more than one title."}</p>
      <p className="ov1783-cap"><b>Step:</b> {"Stack the winners, count each, keep those above one."}</p>
    </div>
  )
}
