const css = `
.ov1892-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1892-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1892-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1892-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1892-d { opacity: .35; }
.ov1892-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1892-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1892-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1892-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1892-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1892-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1892-root * { animation: none !important; } }
@keyframes ov1892-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1892-root" role="img" aria-label={"Pages friends like that the user has not liked."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 72" aria-hidden="true">
        <rect className={"ov1892-c"} x={8.0} y={14} width={79.0} height={22} />
        <text className={"ov1892-tx"} x={47.5} y={25.0} fontSize={11}>{"user"}</text>
        <rect className={"ov1892-c"} x={87.0} y={14} width={79.0} height={22} />
        <text className={"ov1892-tx"} x={126.5} y={25.0} fontSize={11}>{"friend"}</text>
        <g>
          <rect className={"ov1892-c"} x={8.0} y={36} width={79.0} height={22} />
          <text className={"ov1892-tx"} x={47.5} y={47.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1892-c"} x={87.0} y={36} width={79.0} height={22} />
          <text className={"ov1892-tx"} x={126.5} y={47.0} fontSize={11}>{"u2"}</text>
        </g>
        <text className={"ov1892-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1892-c"} x={194.0} y={14} width={52.7} height={22} />
        <text className={"ov1892-tx"} x={220.3} y={25.0} fontSize={11}>{"user"}</text>
        <rect className={"ov1892-c"} x={246.7} y={14} width={52.7} height={22} />
        <text className={"ov1892-tx"} x={273.0} y={25.0} fontSize={11}>{"page"}</text>
        <rect className={"ov1892-c"} x={299.3} y={14} width={52.7} height={22} />
        <text className={"ov1892-tx"} x={325.7} y={25.0} fontSize={11}>{"friends"}</text>
        <g style={{ animation: "ov1892-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1892-c"} x={194.0} y={36} width={52.7} height={22} />
          <text className={"ov1892-tx"} x={220.3} y={47.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1892-c"} x={246.7} y={36} width={52.7} height={22} />
          <text className={"ov1892-tx"} x={273.0} y={47.0} fontSize={11}>{"p3"}</text>
          <rect className={"ov1892-c"} x={299.3} y={36} width={52.7} height={22} />
          <text className={"ov1892-tx"} x={325.7} y={47.0} fontSize={11}>{"2"}</text>
        </g>
      </svg>
      <p className="ov1892-cap"><b>Goal:</b> {"Pages friends like that the user has not liked."}</p>
      <p className="ov1892-cap"><b>Step:</b> {"Count distinct friends who liked each page."}</p>
    </div>
  )
}
