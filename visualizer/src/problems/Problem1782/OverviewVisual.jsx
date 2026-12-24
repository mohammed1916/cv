const css = `
.ov1782-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1782-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1782-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1782-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1782-d { opacity: .35; }
.ov1782-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1782-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1782-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1782-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1782-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1782-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1782-root * { animation: none !important; } }
@keyframes ov1782-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1782-root" role="img" aria-label={"Count pairs whose shared degree sum beats each query."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1782-c"} x={32.5} y={102.0} width={40.0} height={18.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1782-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1782-lb"} x={52.5} y={134}>{"1"}</text>
        <rect className={"ov1782-c"} x={117.5} y={84.0} width={40.0} height={36.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1782-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1782-lb"} x={137.5} y={134}>{"2"}</text>
        <rect className={"ov1782-h"} x={202.5} y={66.0} width={40.0} height={54.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1782-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1782-lb"} x={222.5} y={134}>{"3"}</text>
        <rect className={"ov1782-h"} x={287.5} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1782-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1782-lb"} x={307.5} y={134}>{"5"}</text>
      </svg>
      <p className="ov1782-cap"><b>Goal:</b> {"Count pairs whose shared degree sum beats each query."}</p>
      <p className="ov1782-cap"><b>Step:</b> {"Sort degrees, then two pointers."}</p>
    </div>
  )
}
