const css = `
.ov1748-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1748-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1748-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1748-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1748-d { opacity: .35; }
.ov1748-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1748-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1748-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1748-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1748-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1748-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1748-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1748-root" role="img" aria-label={"Sum the values that occur exactly once."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1748-lbl"} x={113.0} y={33.0}>{"values"}</text>
        <rect className={"ov1748-h"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1748-tx"} x={140.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1748-c ov1748-d"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1748-tx"} x={184.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1748-c ov1748-d"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1748-tx"} x={228.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1748-h"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1748-tx"} x={272.0} y={33.0} fontSize={13}>{"3"}</text>
      </svg>
      <p className="ov1748-cap"><b>Goal:</b> {"Sum the values that occur exactly once."}</p>
      <p className="ov1748-cap"><b>Step:</b> {"Count occurrences and keep the singles."}</p>
    </div>
  )
}
