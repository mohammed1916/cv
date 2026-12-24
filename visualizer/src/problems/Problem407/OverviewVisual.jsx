export default function OverviewVisual() {
  return (
    <div className="ov407" role="img" aria-label={"Trapped rain water in 2D"}>
      <style>{`
.ov407 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov407-title { font-weight: 600; }
.ov407-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov407-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov407-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov407-lit 5.5s infinite; }
.ov407-arr { color: var(--text-dim); }
.ov407-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov407-cap { grid-area: 1 / 1; opacity: 0; animation: ov407-cap 5.5s infinite; }
.ov407-goal { color: var(--primary); font-weight: 600; }
@keyframes ov407-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 7.27% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.27%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov407-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov407 .ov407-c, .ov407 .ov407-cap { animation: none; } .ov407 .ov407-cap { opacity: 0; } .ov407 .ov407-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov407-title">{"Trapped rain water in 2D"}</div>
      <div className="ov407-board">
          <div className="ov407-row"><span className="ov407-c" style={{ animationDelay: "-5.00s" }}>{"1"}</span><span className="ov407-c" style={{ animationDelay: "-4.50s" }}>{"4"}</span><span className="ov407-c" style={{ animationDelay: "-4.00s" }}>{"3"}</span></div>
          <div className="ov407-row"><span className="ov407-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov407-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov407-c" style={{ animationDelay: "-2.50s" }}>{"4"}</span></div>
          <div className="ov407-row"><span className="ov407-c" style={{ animationDelay: "-2.00s" }}>{"2"}</span><span className="ov407-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span><span className="ov407-c" style={{ animationDelay: "-1.00s" }}>{"1"}</span></div>
      </div>
      <div className="ov407-caps">
        <span className="ov407-cap" style={{ animationDelay: "-0.00s" }}>{"Start from outside walls"}</span>
        <span className="ov407-cap" style={{ animationDelay: "-3.67s" }}>{"Push lowest boundary cell"}</span>
        <span className="ov407-cap" style={{ animationDelay: "-1.83s" }}>{"Water fills inside basins"}</span>
      </div>
      <div className="ov407-goal">{"Goal: Total trapped water"}</div>
    </div>
  );
}
