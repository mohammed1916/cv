const css = `
.ov1759-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1759-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1759-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1759-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1759-d { opacity: .35; }
.ov1759-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1759-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1759-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1759-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1759-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1759-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1759-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1759-root" role="img" aria-label={"Count substrings made of one repeated letter."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1759-lbl"} x={91.0} y={33.0}>{"text"}</text>
        <rect className={"ov1759-h"} x={99.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1759-tx"} x={118.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1759-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1759-tx"} x={162.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1759-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1759-tx"} x={206.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1759-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1759-tx"} x={250.0} y={33.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1759-c"} x={275.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1759-tx"} x={294.0} y={33.0} fontSize={13}>{"b"}</text>
      </svg>
      <p className="ov1759-cap"><b>Goal:</b> {"Count substrings made of one repeated letter."}</p>
      <p className="ov1759-cap"><b>Step:</b> {"A run of length L contributes L(L+1)/2."}</p>
    </div>
  )
}
