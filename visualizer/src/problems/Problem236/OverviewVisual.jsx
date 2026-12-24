export default function OverviewVisual() {
  return (
    <div className="ov236" role="img" aria-label={"Lowest common ancestor"}>
      <style>{`
.ov236 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov236-title { font-weight: 600; }
.ov236-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov236-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov236-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov236-lit 4.5s infinite; }
.ov236-arr { color: var(--text-dim); }
.ov236-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov236-cap { grid-area: 1 / 1; opacity: 0; animation: ov236-cap 4.5s infinite; }
.ov236-goal { color: var(--primary); font-weight: 600; }
@keyframes ov236-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov236-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov236 .ov236-c, .ov236 .ov236-cap { animation: none; } .ov236 .ov236-cap { opacity: 0; } .ov236 .ov236-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov236-title">{"Lowest common ancestor"}</div>
      <div className="ov236-board">
          <div className="ov236-row"><span className="ov236-c" style={{ animationDelay: "-4.00s" }}>{"3"}</span></div>
          <div className="ov236-row"><span className="ov236-c" style={{ animationDelay: "-3.50s" }}>{"5"}</span><span className="ov236-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span></div>
          <div className="ov236-row"><span className="ov236-c" style={{ animationDelay: "-2.50s" }}>{"6"}</span><span className="ov236-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov236-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov236-c" style={{ animationDelay: "-1.00s" }}>{"8"}</span></div>
      </div>
      <div className="ov236-caps">
        <span className="ov236-cap" style={{ animationDelay: "-0.00s" }}>{"Search left and right subtrees"}</span>
        <span className="ov236-cap" style={{ animationDelay: "-3.00s" }}>{"Note nodes found below"}</span>
        <span className="ov236-cap" style={{ animationDelay: "-1.50s" }}>{"Node where both meet"}</span>
      </div>
      <div className="ov236-goal">{"Goal: Lowest common ancestor"}</div>
    </div>
  );
}
