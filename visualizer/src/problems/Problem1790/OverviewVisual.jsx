const css = `
.ov1790-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1790-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1790-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1790-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1790-d { opacity: .35; }
.ov1790-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1790-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1790-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1790-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1790-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1790-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1790-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1790-root" role="img" aria-label={"Can one swap make the two strings equal?"}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1790-lbl"} x={113.0} y={33.0}>{"s1"}</text>
        <rect className={"ov1790-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1790-tx"} x={140.0} y={33.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1790-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1790-tx"} x={184.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1790-h"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1790-tx"} x={228.0} y={33.0} fontSize={13}>{"n"}</text>
        <rect className={"ov1790-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1790-tx"} x={272.0} y={33.0} fontSize={13}>{"k"}</text>
        <text className={"ov1790-lbl"} x={113.0} y={83.0}>{"s2"}</text>
        <rect className={"ov1790-c"} x={121.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1790-tx"} x={140.0} y={83.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1790-h"} x={165.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1790-tx"} x={184.0} y={83.0} fontSize={13}>{"n"}</text>
        <rect className={"ov1790-h"} x={209.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1790-tx"} x={228.0} y={83.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1790-c"} x={253.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1790-tx"} x={272.0} y={83.0} fontSize={13}>{"k"}</text>
      </svg>
      <p className="ov1790-cap"><b>Goal:</b> {"Can one swap make the two strings equal?"}</p>
      <p className="ov1790-cap"><b>Step:</b> {"Compare the mismatched positions."}</p>
    </div>
  )
}
