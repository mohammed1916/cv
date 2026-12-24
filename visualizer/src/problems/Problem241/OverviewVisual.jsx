export default function OverviewVisual() {
  return (
    <div className="ov241" role="img" aria-label={"Ways to group operators"}>
      <style>{`
.ov241 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov241-title { font-weight: 600; }
.ov241-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov241-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov241-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov241-lit 4.0s infinite; }
.ov241-arr { color: var(--text-dim); }
.ov241-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov241-cap { grid-area: 1 / 1; opacity: 0; animation: ov241-cap 4.0s infinite; }
.ov241-goal { color: var(--primary); font-weight: 600; }
@keyframes ov241-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov241-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov241 .ov241-c, .ov241 .ov241-cap { animation: none; } .ov241 .ov241-cap { opacity: 0; } .ov241 .ov241-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov241-title">{"Ways to group operators"}</div>
      <div className="ov241-board">
          <div className="ov241-row"><span className="ov241-c" style={{ animationDelay: "-3.50s" }}>{"2"}</span><span className="ov241-c" style={{ animationDelay: "-3.00s" }}>{"-"}</span><span className="ov241-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov241-c" style={{ animationDelay: "-2.00s" }}>{"-"}</span><span className="ov241-c" style={{ animationDelay: "-1.50s" }}>{"1"}</span></div>
      </div>
      <div className="ov241-caps">
        <span className="ov241-cap" style={{ animationDelay: "-0.00s" }}>{"Split at each operator"}</span>
        <span className="ov241-cap" style={{ animationDelay: "-2.67s" }}>{"Solve left and right parts"}</span>
        <span className="ov241-cap" style={{ animationDelay: "-1.33s" }}>{"Combine every pair of results"}</span>
      </div>
      <div className="ov241-goal">{"Goal: All possible results"}</div>
    </div>
  );
}
