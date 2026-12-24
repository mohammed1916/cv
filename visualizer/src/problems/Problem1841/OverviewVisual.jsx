const css = `
.ov1841-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1841-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1841-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1841-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1841-d { opacity: .35; }
.ov1841-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1841-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1841-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1841-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1841-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1841-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1841-root * { animation: none !important; } }
@keyframes ov1841-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1841-root" role="img" aria-label={"Points and goals per team from match scores."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1841-c"} x={8.0} y={14} width={52.7} height={22} />
        <text className={"ov1841-tx"} x={34.3} y={25.0} fontSize={11}>{"match"}</text>
        <rect className={"ov1841-c"} x={60.7} y={14} width={52.7} height={22} />
        <text className={"ov1841-tx"} x={87.0} y={25.0} fontSize={11}>{"home"}</text>
        <rect className={"ov1841-c"} x={113.3} y={14} width={52.7} height={22} />
        <text className={"ov1841-tx"} x={139.7} y={25.0} fontSize={11}>{"away"}</text>
        <g>
          <rect className={"ov1841-c"} x={8.0} y={36} width={52.7} height={22} />
          <text className={"ov1841-tx"} x={34.3} y={47.0} fontSize={11}>{"m1"}</text>
          <rect className={"ov1841-c"} x={60.7} y={36} width={52.7} height={22} />
          <text className={"ov1841-tx"} x={87.0} y={47.0} fontSize={11}>{"A 2"}</text>
          <rect className={"ov1841-c"} x={113.3} y={36} width={52.7} height={22} />
          <text className={"ov1841-tx"} x={139.7} y={47.0} fontSize={11}>{"B 1"}</text>
        </g>
        <text className={"ov1841-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1841-c"} x={194.0} y={14} width={79.0} height={22} />
        <text className={"ov1841-tx"} x={233.5} y={25.0} fontSize={11}>{"team"}</text>
        <rect className={"ov1841-c"} x={273.0} y={14} width={79.0} height={22} />
        <text className={"ov1841-tx"} x={312.5} y={25.0} fontSize={11}>{"points"}</text>
        <g style={{ animation: "ov1841-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1841-c"} x={194.0} y={36} width={79.0} height={22} />
          <text className={"ov1841-tx"} x={233.5} y={47.0} fontSize={11}>{"A"}</text>
          <rect className={"ov1841-c"} x={273.0} y={36} width={79.0} height={22} />
          <text className={"ov1841-tx"} x={312.5} y={47.0} fontSize={11}>{"3"}</text>
        </g>
        <g style={{ animation: "ov1841-fade 4s ease-in-out 1.1s infinite both" }}>
          <rect className={"ov1841-c"} x={194.0} y={58} width={79.0} height={22} />
          <text className={"ov1841-tx"} x={233.5} y={69.0} fontSize={11}>{"B"}</text>
          <rect className={"ov1841-c"} x={273.0} y={58} width={79.0} height={22} />
          <text className={"ov1841-tx"} x={312.5} y={69.0} fontSize={11}>{"0"}</text>
        </g>
      </svg>
      <p className="ov1841-cap"><b>Goal:</b> {"Points and goals per team from match scores."}</p>
      <p className="ov1841-cap"><b>Step:</b> {"Each match gives points to winner or both on draw."}</p>
    </div>
  )
}
