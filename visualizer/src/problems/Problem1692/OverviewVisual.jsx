const css = `
.ov1692-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1692-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1692-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1692-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1692-d { opacity: .35; }
.ov1692-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1692-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1692-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1692-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1692-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1692-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1692-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1692-root" role="img" aria-label={"Split n identical candies into k non-empty bags."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <text className={"ov1692-lbl"} x={135.0} y={33.0}>{"bag 1"}</text>
        <rect className={"ov1692-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1692-tx"} x={162.0} y={33.0} fontSize={13}>{"o"}</text>
        <rect className={"ov1692-c"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1692-tx"} x={206.0} y={33.0} fontSize={13}>{"o"}</text>
        <rect className={"ov1692-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1692-tx"} x={250.0} y={33.0} fontSize={13}>{"o"}</text>
        <text className={"ov1692-lbl"} x={135.0} y={83.0}>{"bag 2"}</text>
        <rect className={"ov1692-c"} x={143.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1692-tx"} x={162.0} y={83.0} fontSize={13}>{"o"}</text>
        <rect className={"ov1692-c"} x={187.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1692-tx"} x={206.0} y={83.0} fontSize={13}>{"o"}</text>
        <text className={"ov1692-lbl"} x={135.0} y={133.0}>{"bag 3"}</text>
        <rect className={"ov1692-c"} x={143.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1692-tx"} x={162.0} y={133.0} fontSize={13}>{"o"}</text>
      </svg>
      <p className="ov1692-cap"><b>Goal:</b> {"Split n identical candies into k non-empty bags."}</p>
      <p className="ov1692-cap"><b>Step:</b> {"Each candy joins a bag or opens a new one."}</p>
    </div>
  )
}
