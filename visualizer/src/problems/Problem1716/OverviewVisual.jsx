const css = `
.ov1716-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1716-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1716-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1716-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1716-d { opacity: .35; }
.ov1716-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1716-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1716-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1716-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1716-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1716-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1716-root * { animation: none !important; } }
@keyframes ov1716-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1716-root" role="img" aria-label={"Total saved over n days, deposits grow weekly."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1716-c"} x={14.0} y={107.1} width={16.3} height={12.9} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1716-lb"} x={22.1} y={134}>{"1"}</text>
        <rect className={"ov1716-c"} x={38.3} y={94.3} width={16.3} height={25.7} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1716-lb"} x={46.4} y={134}>{"2"}</text>
        <rect className={"ov1716-c"} x={62.6} y={81.4} width={16.3} height={38.6} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1716-lb"} x={70.7} y={134}>{"3"}</text>
        <rect className={"ov1716-c"} x={86.9} y={68.6} width={16.3} height={51.4} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1716-lb"} x={95.0} y={134}>{"4"}</text>
        <rect className={"ov1716-c"} x={111.1} y={55.7} width={16.3} height={64.3} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 0.60s infinite" }} />
        <text className={"ov1716-lb"} x={119.3} y={134}>{"5"}</text>
        <rect className={"ov1716-c"} x={135.4} y={42.9} width={16.3} height={77.1} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 0.75s infinite" }} />
        <text className={"ov1716-lb"} x={143.6} y={134}>{"6"}</text>
        <rect className={"ov1716-c"} x={159.7} y={30.0} width={16.3} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 0.90s infinite" }} />
        <text className={"ov1716-lb"} x={167.9} y={134}>{"7"}</text>
        <rect className={"ov1716-c"} x={184.0} y={94.3} width={16.3} height={25.7} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 1.05s infinite" }} />
        <text className={"ov1716-lb"} x={192.1} y={134}>{"2"}</text>
        <rect className={"ov1716-c"} x={208.3} y={81.4} width={16.3} height={38.6} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 1.20s infinite" }} />
        <text className={"ov1716-lb"} x={216.4} y={134}>{"3"}</text>
        <rect className={"ov1716-c"} x={232.6} y={68.6} width={16.3} height={51.4} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 1.35s infinite" }} />
        <text className={"ov1716-lb"} x={240.7} y={134}>{"4"}</text>
        <rect className={"ov1716-c"} x={256.9} y={55.7} width={16.3} height={64.3} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 1.50s infinite" }} />
        <text className={"ov1716-lb"} x={265.0} y={134}>{"5"}</text>
        <rect className={"ov1716-c"} x={281.1} y={42.9} width={16.3} height={77.1} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 1.65s infinite" }} />
        <text className={"ov1716-lb"} x={289.3} y={134}>{"6"}</text>
        <rect className={"ov1716-c"} x={305.4} y={30.0} width={16.3} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 1.80s infinite" }} />
        <text className={"ov1716-lb"} x={313.6} y={134}>{"7"}</text>
        <rect className={"ov1716-c"} x={329.7} y={81.4} width={16.3} height={38.6} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1716-grow 2.6s ease-in-out 1.95s infinite" }} />
        <text className={"ov1716-lb"} x={337.9} y={134}>{"3"}</text>
      </svg>
      <p className="ov1716-cap"><b>Goal:</b> {"Total saved over n days, deposits grow weekly."}</p>
      <p className="ov1716-cap"><b>Step:</b> {"Each week deposits one more than the week before."}</p>
    </div>
  )
}
