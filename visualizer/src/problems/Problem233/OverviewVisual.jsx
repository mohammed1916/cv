export default function OverviewVisual() {
  return (
    <div className="ov233" role="img" aria-label={"Count digit ones"}>
      <style>{`
.ov233 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov233-title { font-weight: 600; }
.ov233-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov233-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov233-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov233-lit 4.0s infinite; }
.ov233-arr { color: var(--text-dim); }
.ov233-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov233-cap { grid-area: 1 / 1; opacity: 0; animation: ov233-cap 4.0s infinite; }
.ov233-goal { color: var(--primary); font-weight: 600; }
@keyframes ov233-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov233-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov233 .ov233-c, .ov233 .ov233-cap { animation: none; } .ov233 .ov233-cap { opacity: 0; } .ov233 .ov233-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov233-title">{"Count digit ones"}</div>
      <div className="ov233-board">
          <div className="ov233-row"><span className="ov233-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov233-c" style={{ animationDelay: "-3.00s" }}>{"10"}</span><span className="ov233-c" style={{ animationDelay: "-2.50s" }}>{"11"}</span><span className="ov233-c" style={{ animationDelay: "-2.00s" }}>{"12"}</span><span className="ov233-c" style={{ animationDelay: "-1.50s" }}>{"13"}</span></div>
      </div>
      <div className="ov233-caps">
        <span className="ov233-cap" style={{ animationDelay: "-0.00s" }}>{"Check each place value"}</span>
        <span className="ov233-cap" style={{ animationDelay: "-2.67s" }}>{"Count digit one per place"}</span>
        <span className="ov233-cap" style={{ animationDelay: "-1.33s" }}>{"Sum the counts"}</span>
      </div>
      <div className="ov233-goal">{"Goal: Total count of digit 1"}</div>
    </div>
  );
}
