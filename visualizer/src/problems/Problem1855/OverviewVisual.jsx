const css = `
.ov1855-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1855-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1855-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1855-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1855-d { opacity: .35; }
.ov1855-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1855-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1855-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1855-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1855-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1855-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1855-root * { animation: none !important; } }
@keyframes ov1855-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(88.0px, 50.0px); } 100% { transform: translate(0px, 0px); } }
.ov1855-tr0 { animation: ov1855-tr0 3.4s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1855-root" role="img" aria-label={"Max j minus i with nums1[i] at most nums2[j]."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1855-lbl"} x={135.0} y={33.0}>{"nums1"}</text>
        <rect className={"ov1855-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1855-tx"} x={162.0} y={33.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1855-c"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1855-tx"} x={206.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1855-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1855-tx"} x={250.0} y={33.0} fontSize={13}>{"2"}</text>
        <text className={"ov1855-lbl"} x={135.0} y={83.0}>{"nums2"}</text>
        <rect className={"ov1855-c"} x={143.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1855-tx"} x={162.0} y={83.0} fontSize={13}>{"6"}</text>
        <rect className={"ov1855-c"} x={187.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1855-tx"} x={206.0} y={83.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1855-h"} x={231.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1855-tx"} x={250.0} y={83.0} fontSize={13}>{"9"}</text>
        <rect className={"ov1855-tr"} x={140.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1855-cap"><b>Goal:</b> {"Max j minus i with nums1[i] at most nums2[j]."}</p>
      <p className="ov1855-cap"><b>Step:</b> {"Two pointers move forward on the second array."}</p>
    </div>
  )
}
