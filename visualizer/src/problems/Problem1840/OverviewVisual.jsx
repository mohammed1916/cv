const css = `
.ov1840-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1840-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1840-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1840-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1840-d { opacity: .35; }
.ov1840-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1840-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1840-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1840-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1840-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1840-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1840-root * { animation: none !important; } }
@keyframes ov1840-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1840-root" role="img" aria-label={"Tallest height allowed for any building."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1840-c"} x={24.0} y={114.0} width={40.0} height={6.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1840-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1840-lb"} x={44.0} y={134}>{"0"}</text>
        <rect className={"ov1840-c"} x={92.0} y={55.7} width={40.0} height={64.3} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1840-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1840-lb"} x={112.0} y={134}>{"5"}</text>
        <rect className={"ov1840-c"} x={160.0} y={94.3} width={40.0} height={25.7} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1840-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1840-lb"} x={180.0} y={134}>{"2"}</text>
        <rect className={"ov1840-h"} x={228.0} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1840-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1840-lb"} x={248.0} y={134}>{"7"}</text>
        <rect className={"ov1840-c"} x={296.0} y={81.4} width={40.0} height={38.6} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1840-grow 2.6s ease-in-out 0.60s infinite" }} />
        <text className={"ov1840-lb"} x={316.0} y={134}>{"3"}</text>
      </svg>
      <p className="ov1840-cap"><b>Goal:</b> {"Tallest height allowed for any building."}</p>
      <p className="ov1840-cap"><b>Step:</b> {"Tighten each cap from both sides."}</p>
    </div>
  )
}
