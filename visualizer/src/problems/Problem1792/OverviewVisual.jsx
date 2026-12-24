const css = `
.ov1792-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1792-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1792-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1792-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1792-d { opacity: .35; }
.ov1792-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1792-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1792-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1792-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1792-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1792-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1792-root * { animation: none !important; } }
@keyframes ov1792-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1792-root" role="img" aria-label={"Add students to classes to raise average pass ratio."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1792-h"} x={32.5} y={90.0} width={40.0} height={30.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1792-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1792-lb"} x={52.5} y={134}>{"2"}</text>
        <rect className={"ov1792-c"} x={117.5} y={45.0} width={40.0} height={75.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1792-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1792-lb"} x={137.5} y={134}>{"5"}</text>
        <rect className={"ov1792-c"} x={202.5} y={75.0} width={40.0} height={45.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1792-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1792-lb"} x={222.5} y={134}>{"3"}</text>
        <rect className={"ov1792-c"} x={287.5} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1792-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1792-lb"} x={307.5} y={134}>{"6"}</text>
      </svg>
      <p className="ov1792-cap"><b>Goal:</b> {"Add students to classes to raise average pass ratio."}</p>
      <p className="ov1792-cap"><b>Step:</b> {"Greedily send each extra student to the largest gain."}</p>
    </div>
  )
}
