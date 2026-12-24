export default function OverviewVisual() {
  return (
    <div className="ov268" role="img" aria-label={"Find the missing number"}>
      <style>{`
.ov268 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov268-title { font-weight: 600; }
.ov268-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov268-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov268-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov268-lit 4.0s infinite; }
.ov268-arr { color: var(--text-dim); }
.ov268-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov268-cap { grid-area: 1 / 1; opacity: 0; animation: ov268-cap 4.0s infinite; }
.ov268-goal { color: var(--primary); font-weight: 600; }
@keyframes ov268-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov268-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov268 .ov268-c, .ov268 .ov268-cap { animation: none; } .ov268 .ov268-cap { opacity: 0; } .ov268 .ov268-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov268-title">{"Find the missing number"}</div>
      <div className="ov268-board">
          <div className="ov268-row"><span className="ov268-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov268-c" style={{ animationDelay: "-3.00s" }}>{"0"}</span><span className="ov268-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span></div>
      </div>
      <div className="ov268-caps">
        <span className="ov268-cap" style={{ animationDelay: "-0.00s" }}>{"Expected sum of 0..n"}</span>
        <span className="ov268-cap" style={{ animationDelay: "-2.67s" }}>{"Subtract actual sum"}</span>
        <span className="ov268-cap" style={{ animationDelay: "-1.33s" }}>{"Remainder is missing"}</span>
      </div>
      <div className="ov268-goal">{"Goal: Missing value"}</div>
    </div>
  );
}
