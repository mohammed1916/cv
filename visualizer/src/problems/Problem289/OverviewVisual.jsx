export default function OverviewVisual() {
  return (
    <div className="ov289" role="img" aria-label={"Game of Life step"}>
      <style>{`
.ov289 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov289-title { font-weight: 600; }
.ov289-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov289-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov289-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov289-lit 7.0s infinite; }
.ov289-arr { color: var(--text-dim); }
.ov289-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov289-cap { grid-area: 1 / 1; opacity: 0; animation: ov289-cap 7.0s infinite; }
.ov289-goal { color: var(--primary); font-weight: 600; }
@keyframes ov289-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 5.71% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 6.71%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov289-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov289 .ov289-c, .ov289 .ov289-cap { animation: none; } .ov289 .ov289-cap { opacity: 0; } .ov289 .ov289-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov289-title">{"Game of Life step"}</div>
      <div className="ov289-board">
          <div className="ov289-row"><span className="ov289-c" style={{ animationDelay: "-6.50s" }}>{"0"}</span><span className="ov289-c" style={{ animationDelay: "-6.00s" }}>{"1"}</span><span className="ov289-c" style={{ animationDelay: "-5.50s" }}>{"0"}</span></div>
          <div className="ov289-row"><span className="ov289-c" style={{ animationDelay: "-5.00s" }}>{"0"}</span><span className="ov289-c" style={{ animationDelay: "-4.50s" }}>{"0"}</span><span className="ov289-c" style={{ animationDelay: "-4.00s" }}>{"1"}</span></div>
          <div className="ov289-row"><span className="ov289-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov289-c" style={{ animationDelay: "-3.00s" }}>{"1"}</span><span className="ov289-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span></div>
          <div className="ov289-row"><span className="ov289-c" style={{ animationDelay: "-2.00s" }}>{"0"}</span><span className="ov289-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov289-c" style={{ animationDelay: "-1.00s" }}>{"0"}</span></div>
      </div>
      <div className="ov289-caps">
        <span className="ov289-cap" style={{ animationDelay: "-0.00s" }}>{"Count live neighbours"}</span>
        <span className="ov289-cap" style={{ animationDelay: "-4.67s" }}>{"Apply four rules"}</span>
        <span className="ov289-cap" style={{ animationDelay: "-2.33s" }}>{"Update all cells together"}</span>
      </div>
      <div className="ov289-goal">{"Goal: Next generation"}</div>
    </div>
  );
}
