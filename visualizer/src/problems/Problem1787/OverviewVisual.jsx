const css = `
.ov1787-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1787-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1787-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1787-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1787-d { opacity: .35; }
.ov1787-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1787-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1787-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1787-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1787-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1787-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1787-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1787-root" role="img" aria-label={"Every length-k window must XOR to zero."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1787-lbl"} x={113.0} y={33.0}>{"segment"}</text>
        <rect className={"ov1787-h"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1787-tx"} x={140.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1787-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1787-tx"} x={184.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1787-h"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1787-tx"} x={228.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1787-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1787-tx"} x={272.0} y={33.0} fontSize={13}>{"3"}</text>
        <text className={"ov1787-lbl"} x={113.0} y={83.0}>{"mod k"}</text>
        <rect className={"ov1787-c"} x={121.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1787-tx"} x={140.0} y={83.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1787-c"} x={165.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1787-tx"} x={184.0} y={83.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1787-c"} x={209.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1787-tx"} x={228.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1787-c"} x={253.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1787-tx"} x={272.0} y={83.0} fontSize={13}>{"3"}</text>
      </svg>
      <p className="ov1787-cap"><b>Goal:</b> {"Every length-k window must XOR to zero."}</p>
      <p className="ov1787-cap"><b>Step:</b> {"Each index class mod k keeps one value."}</p>
    </div>
  )
}
