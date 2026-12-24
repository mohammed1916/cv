const css = `
.ov1729-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1729-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1729-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1729-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1729-d { opacity: .35; }
.ov1729-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1729-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1729-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1729-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1729-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1729-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1729-root * { animation: none !important; } }
@keyframes ov1729-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1729-root" role="img" aria-label={"Count followers for each user."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 116" aria-hidden="true">
        <rect className={"ov1729-c"} x={8.0} y={14} width={79.0} height={22} />
        <text className={"ov1729-tx"} x={47.5} y={25.0} fontSize={11}>{"follower"}</text>
        <rect className={"ov1729-c"} x={87.0} y={14} width={79.0} height={22} />
        <text className={"ov1729-tx"} x={126.5} y={25.0} fontSize={11}>{"user"}</text>
        <g>
          <rect className={"ov1729-c"} x={8.0} y={36} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={47.5} y={47.0} fontSize={11}>{"u2"}</text>
          <rect className={"ov1729-c"} x={87.0} y={36} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={126.5} y={47.0} fontSize={11}>{"u1"}</text>
        </g>
        <g>
          <rect className={"ov1729-c"} x={8.0} y={58} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={47.5} y={69.0} fontSize={11}>{"u3"}</text>
          <rect className={"ov1729-c"} x={87.0} y={58} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={126.5} y={69.0} fontSize={11}>{"u1"}</text>
        </g>
        <g>
          <rect className={"ov1729-c"} x={8.0} y={80} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={47.5} y={91.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1729-c"} x={87.0} y={80} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={126.5} y={91.0} fontSize={11}>{"u2"}</text>
        </g>
        <text className={"ov1729-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1729-c"} x={194.0} y={14} width={79.0} height={22} />
        <text className={"ov1729-tx"} x={233.5} y={25.0} fontSize={11}>{"user"}</text>
        <rect className={"ov1729-c"} x={273.0} y={14} width={79.0} height={22} />
        <text className={"ov1729-tx"} x={312.5} y={25.0} fontSize={11}>{"count"}</text>
        <g style={{ animation: "ov1729-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1729-c"} x={194.0} y={36} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={233.5} y={47.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1729-c"} x={273.0} y={36} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={312.5} y={47.0} fontSize={11}>{"2"}</text>
        </g>
        <g style={{ animation: "ov1729-fade 4s ease-in-out 1.1s infinite both" }}>
          <rect className={"ov1729-c"} x={194.0} y={58} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={233.5} y={69.0} fontSize={11}>{"u2"}</text>
          <rect className={"ov1729-c"} x={273.0} y={58} width={79.0} height={22} />
          <text className={"ov1729-tx"} x={312.5} y={69.0} fontSize={11}>{"1"}</text>
        </g>
      </svg>
      <p className="ov1729-cap"><b>Goal:</b> {"Count followers for each user."}</p>
      <p className="ov1729-cap"><b>Step:</b> {"Group the follow rows by the followed user."}</p>
    </div>
  )
}
