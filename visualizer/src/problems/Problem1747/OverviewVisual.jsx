const css = `
.ov1747-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1747-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1747-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1747-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1747-d { opacity: .35; }
.ov1747-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1747-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1747-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1747-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1747-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1747-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1747-root * { animation: none !important; } }
@keyframes ov1747-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1747-root" role="img" aria-label={"Accounts logged in from two IPs at overlapping times."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1747-c"} x={8.0} y={14} width={39.5} height={22} />
        <text className={"ov1747-tx"} x={27.8} y={25.0} fontSize={11}>{"user"}</text>
        <rect className={"ov1747-c"} x={47.5} y={14} width={39.5} height={22} />
        <text className={"ov1747-tx"} x={67.2} y={25.0} fontSize={11}>{"ip"}</text>
        <rect className={"ov1747-c"} x={87.0} y={14} width={39.5} height={22} />
        <text className={"ov1747-tx"} x={106.8} y={25.0} fontSize={11}>{"start"}</text>
        <rect className={"ov1747-c"} x={126.5} y={14} width={39.5} height={22} />
        <text className={"ov1747-tx"} x={146.2} y={25.0} fontSize={11}>{"end"}</text>
        <g>
          <rect className={"ov1747-c"} x={8.0} y={36} width={39.5} height={22} />
          <text className={"ov1747-tx"} x={27.8} y={47.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1747-c"} x={47.5} y={36} width={39.5} height={22} />
          <text className={"ov1747-tx"} x={67.2} y={47.0} fontSize={11}>{"ip1"}</text>
          <rect className={"ov1747-c"} x={87.0} y={36} width={39.5} height={22} />
          <text className={"ov1747-tx"} x={106.8} y={47.0} fontSize={11}>{"1"}</text>
          <rect className={"ov1747-c"} x={126.5} y={36} width={39.5} height={22} />
          <text className={"ov1747-tx"} x={146.2} y={47.0} fontSize={11}>{"5"}</text>
        </g>
        <g>
          <rect className={"ov1747-c"} x={8.0} y={58} width={39.5} height={22} />
          <text className={"ov1747-tx"} x={27.8} y={69.0} fontSize={11}>{"u1"}</text>
          <rect className={"ov1747-c"} x={47.5} y={58} width={39.5} height={22} />
          <text className={"ov1747-tx"} x={67.2} y={69.0} fontSize={11}>{"ip2"}</text>
          <rect className={"ov1747-c"} x={87.0} y={58} width={39.5} height={22} />
          <text className={"ov1747-tx"} x={106.8} y={69.0} fontSize={11}>{"4"}</text>
          <rect className={"ov1747-c"} x={126.5} y={58} width={39.5} height={22} />
          <text className={"ov1747-tx"} x={146.2} y={69.0} fontSize={11}>{"8"}</text>
        </g>
        <text className={"ov1747-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1747-c"} x={194.0} y={14} width={158.0} height={22} />
        <text className={"ov1747-tx"} x={273.0} y={25.0} fontSize={11}>{"banned user"}</text>
        <g style={{ animation: "ov1747-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1747-c"} x={194.0} y={36} width={158.0} height={22} />
          <text className={"ov1747-tx"} x={273.0} y={47.0} fontSize={11}>{"u1"}</text>
        </g>
      </svg>
      <p className="ov1747-cap"><b>Goal:</b> {"Accounts logged in from two IPs at overlapping times."}</p>
      <p className="ov1747-cap"><b>Step:</b> {"Self-join sessions and compare time ranges."}</p>
    </div>
  )
}
