const css = `
.ov1858-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1858-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1858-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1858-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1858-d { opacity: .35; }
.ov1858-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1858-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1858-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1858-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1858-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1858-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1858-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1858-root" role="img" aria-label={"Longest word whose every prefix is present."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1858-lbl"} x={113.0} y={33.0}>{"words"}</text>
        <rect className={"ov1858-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1858-tx"} x={140.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1858-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1858-tx"} x={184.0} y={33.0} fontSize={13}>{"ap"}</text>
        <rect className={"ov1858-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1858-tx"} x={228.0} y={33.0} fontSize={11}>{"app"}</text>
        <rect className={"ov1858-h"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1858-tx"} x={272.0} y={33.0} fontSize={11}>{"apple"}</text>
      </svg>
      <p className="ov1858-cap"><b>Goal:</b> {"Longest word whose every prefix is present."}</p>
      <p className="ov1858-cap"><b>Step:</b> {"Check each prefix exists in the set."}</p>
    </div>
  )
}
