const css = `
.ov1683-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1683-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1683-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1683-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1683-d { opacity: .35; }
.ov1683-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1683-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1683-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1683-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1683-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1683-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1683-root * { animation: none !important; } }
@keyframes ov1683-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1683-root" role="img" aria-label={"Keep tweets whose content is over fifteen characters."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1683-c"} x={8.0} y={14} width={79.0} height={22} />
        <text className={"ov1683-tx"} x={47.5} y={25.0} fontSize={11}>{"id"}</text>
        <rect className={"ov1683-c"} x={87.0} y={14} width={79.0} height={22} />
        <text className={"ov1683-tx"} x={126.5} y={25.0} fontSize={11}>{"content"}</text>
        <g>
          <rect className={"ov1683-c"} x={8.0} y={36} width={79.0} height={22} />
          <text className={"ov1683-tx"} x={47.5} y={47.0} fontSize={11}>{"1"}</text>
          <rect className={"ov1683-c"} x={87.0} y={36} width={79.0} height={22} />
          <text className={"ov1683-tx"} x={126.5} y={47.0} fontSize={11}>{"short"}</text>
        </g>
        <g>
          <rect className={"ov1683-c"} x={8.0} y={58} width={79.0} height={22} />
          <text className={"ov1683-tx"} x={47.5} y={69.0} fontSize={11}>{"2"}</text>
          <rect className={"ov1683-c"} x={87.0} y={58} width={79.0} height={22} />
          <text className={"ov1683-tx"} x={126.5} y={69.0} fontSize={11}>{"a longer post"}</text>
        </g>
        <text className={"ov1683-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1683-c"} x={194.0} y={14} width={158.0} height={22} />
        <text className={"ov1683-tx"} x={273.0} y={25.0} fontSize={11}>{"id"}</text>
        <g style={{ animation: "ov1683-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1683-c"} x={194.0} y={36} width={158.0} height={22} />
          <text className={"ov1683-tx"} x={273.0} y={47.0} fontSize={11}>{"2"}</text>
        </g>
      </svg>
      <p className="ov1683-cap"><b>Goal:</b> {"Keep tweets whose content is over fifteen characters."}</p>
      <p className="ov1683-cap"><b>Step:</b> {"Check the length of each row."}</p>
    </div>
  )
}
