const css = `
.ov1684-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1684-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1684-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1684-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1684-d { opacity: .35; }
.ov1684-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1684-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1684-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1684-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1684-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1684-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1684-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1684-root" role="img" aria-label={"Count words using only allowed letters."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1684-lbl"} x={135.0} y={33.0}>{"allowed"}</text>
        <rect className={"ov1684-c"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1684-tx"} x={162.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1684-c"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1684-tx"} x={206.0} y={33.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1684-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1684-tx"} x={250.0} y={33.0} fontSize={13}>{"c"}</text>
        <text className={"ov1684-lbl"} x={135.0} y={83.0}>{"word"}</text>
        <rect className={"ov1684-c"} x={143.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1684-tx"} x={162.0} y={83.0} fontSize={13}>{"ab"}</text>
        <rect className={"ov1684-h ov1684-d"} x={187.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1684-tx"} x={206.0} y={83.0} fontSize={13}>{"bd"}</text>
      </svg>
      <p className="ov1684-cap"><b>Goal:</b> {"Count words using only allowed letters."}</p>
      <p className="ov1684-cap"><b>Step:</b> {"Any letter outside the allowed set disqualifies a word."}</p>
    </div>
  )
}
