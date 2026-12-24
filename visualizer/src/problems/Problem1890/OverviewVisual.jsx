const css = `
.ov1890-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1890-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1890-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1890-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1890-d { opacity: .35; }
.ov1890-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1890-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1890-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1890-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1890-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1890-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1890-root * { animation: none !important; } }
@keyframes ov1890-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1890-root" role="img" aria-label={"Latest login within 2020 for each user."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1890-c"} x={8.0} y={14} width={79.0} height={22} />
        <text className={"ov1890-tx"} x={47.5} y={25.0} fontSize={11}>{"user"}</text>
        <rect className={"ov1890-c"} x={87.0} y={14} width={79.0} height={22} />
        <text className={"ov1890-tx"} x={126.5} y={25.0} fontSize={11}>{"time"}</text>
        <g>
          <rect className={"ov1890-c"} x={8.0} y={36} width={79.0} height={22} />
          <text className={"ov1890-tx"} x={47.5} y={47.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1890-c"} x={87.0} y={36} width={79.0} height={22} />
          <text className={"ov1890-tx"} x={126.5} y={47.0} fontSize={11}>{"2019-12"}</text>
        </g>
        <g>
          <rect className={"ov1890-c"} x={8.0} y={58} width={79.0} height={22} />
          <text className={"ov1890-tx"} x={47.5} y={69.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1890-c"} x={87.0} y={58} width={79.0} height={22} />
          <text className={"ov1890-tx"} x={126.5} y={69.0} fontSize={11}>{"2020-03"}</text>
        </g>
        <text className={"ov1890-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1890-c"} x={194.0} y={14} width={79.0} height={22} />
        <text className={"ov1890-tx"} x={233.5} y={25.0} fontSize={11}>{"user"}</text>
        <rect className={"ov1890-c"} x={273.0} y={14} width={79.0} height={22} />
        <text className={"ov1890-tx"} x={312.5} y={25.0} fontSize={11}>{"last login"}</text>
        <g style={{ animation: "ov1890-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1890-c"} x={194.0} y={36} width={79.0} height={22} />
          <text className={"ov1890-tx"} x={233.5} y={47.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1890-c"} x={273.0} y={36} width={79.0} height={22} />
          <text className={"ov1890-tx"} x={312.5} y={47.0} fontSize={11}>{"2020-03"}</text>
        </g>
      </svg>
      <p className="ov1890-cap"><b>Goal:</b> {"Latest login within 2020 for each user."}</p>
      <p className="ov1890-cap"><b>Step:</b> {"Filter to 2020 and keep the largest time per user."}</p>
    </div>
  )
}
