const css = `
.ov1693-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1693-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1693-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1693-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1693-d { opacity: .35; }
.ov1693-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1693-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1693-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1693-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1693-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1693-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1693-root * { animation: none !important; } }
@keyframes ov1693-fade { 0%, 25% { opacity: 0; } 40%, 100% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1693-root" role="img" aria-label={"Count distinct leads and partners per date and make."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 94" aria-hidden="true">
        <rect className={"ov1693-c"} x={8.0} y={14} width={39.5} height={22} />
        <text className={"ov1693-tx"} x={27.8} y={25.0} fontSize={11}>{"date"}</text>
        <rect className={"ov1693-c"} x={47.5} y={14} width={39.5} height={22} />
        <text className={"ov1693-tx"} x={67.2} y={25.0} fontSize={11}>{"make"}</text>
        <rect className={"ov1693-c"} x={87.0} y={14} width={39.5} height={22} />
        <text className={"ov1693-tx"} x={106.8} y={25.0} fontSize={11}>{"lead"}</text>
        <rect className={"ov1693-c"} x={126.5} y={14} width={39.5} height={22} />
        <text className={"ov1693-tx"} x={146.2} y={25.0} fontSize={11}>{"partner"}</text>
        <g>
          <rect className={"ov1693-c"} x={8.0} y={36} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={27.8} y={47.0} fontSize={11}>{"d1"}</text>
          <rect className={"ov1693-c"} x={47.5} y={36} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={67.2} y={47.0} fontSize={11}>{"X"}</text>
          <rect className={"ov1693-c"} x={87.0} y={36} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={106.8} y={47.0} fontSize={11}>{"7"}</text>
          <rect className={"ov1693-c"} x={126.5} y={36} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={146.2} y={47.0} fontSize={11}>{"3"}</text>
        </g>
        <g>
          <rect className={"ov1693-c"} x={8.0} y={58} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={27.8} y={69.0} fontSize={11}>{"d1"}</text>
          <rect className={"ov1693-c"} x={47.5} y={58} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={67.2} y={69.0} fontSize={11}>{"X"}</text>
          <rect className={"ov1693-c"} x={87.0} y={58} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={106.8} y={69.0} fontSize={11}>{"7"}</text>
          <rect className={"ov1693-c"} x={126.5} y={58} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={146.2} y={69.0} fontSize={11}>{"4"}</text>
        </g>
        <text className={"ov1693-lb"} x={180} y={70}>{"->"}</text>
        <rect className={"ov1693-c"} x={194.0} y={14} width={39.5} height={22} />
        <text className={"ov1693-tx"} x={213.8} y={25.0} fontSize={11}>{"date"}</text>
        <rect className={"ov1693-c"} x={233.5} y={14} width={39.5} height={22} />
        <text className={"ov1693-tx"} x={253.2} y={25.0} fontSize={11}>{"make"}</text>
        <rect className={"ov1693-c"} x={273.0} y={14} width={39.5} height={22} />
        <text className={"ov1693-tx"} x={292.8} y={25.0} fontSize={11}>{"leads"}</text>
        <rect className={"ov1693-c"} x={312.5} y={14} width={39.5} height={22} />
        <text className={"ov1693-tx"} x={332.2} y={25.0} fontSize={11}>{"partners"}</text>
        <g style={{ animation: "ov1693-fade 4s ease-in-out 0.6s infinite both" }}>
          <rect className={"ov1693-c"} x={194.0} y={36} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={213.8} y={47.0} fontSize={11}>{"d1"}</text>
          <rect className={"ov1693-c"} x={233.5} y={36} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={253.2} y={47.0} fontSize={11}>{"X"}</text>
          <rect className={"ov1693-c"} x={273.0} y={36} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={292.8} y={47.0} fontSize={11}>{"1"}</text>
          <rect className={"ov1693-c"} x={312.5} y={36} width={39.5} height={22} />
          <text className={"ov1693-tx"} x={332.2} y={47.0} fontSize={11}>{"2"}</text>
        </g>
      </svg>
      <p className="ov1693-cap"><b>Goal:</b> {"Count distinct leads and partners per date and make."}</p>
      <p className="ov1693-cap"><b>Step:</b> {"Group the rows, then count unique values."}</p>
    </div>
  )
}
