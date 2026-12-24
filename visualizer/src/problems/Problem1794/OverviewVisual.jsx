const css = `
.ov1794-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1794-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1794-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1794-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1794-d { opacity: .35; }
.ov1794-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1794-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1794-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1794-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1794-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1794-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1794-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1794-root" role="img" aria-label={"Smallest index gap among matching letters."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1794-lbl"} x={113.0} y={33.0}>{"s"}</text>
        <rect className={"ov1794-h"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1794-tx"} x={140.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1794-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1794-tx"} x={184.0} y={33.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1794-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1794-tx"} x={228.0} y={33.0} fontSize={13}>{"c"}</text>
        <rect className={"ov1794-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1794-tx"} x={272.0} y={33.0} fontSize={13}>{"a"}</text>
        <text className={"ov1794-lbl"} x={113.0} y={83.0}>{"t"}</text>
        <rect className={"ov1794-c"} x={121.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1794-tx"} x={140.0} y={83.0} fontSize={13}>{"c"}</text>
        <rect className={"ov1794-c"} x={165.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1794-tx"} x={184.0} y={83.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1794-h"} x={209.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1794-tx"} x={228.0} y={83.0} fontSize={13}>{"a"}</text>
      </svg>
      <p className="ov1794-cap"><b>Goal:</b> {"Smallest index gap among matching letters."}</p>
      <p className="ov1794-cap"><b>Step:</b> {"Compare start positions in both strings."}</p>
    </div>
  )
}
