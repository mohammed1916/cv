export default function OverviewVisual() {
  return (
    <div className="ov299" role="img" aria-label={"Bulls and cows hint"}>
      <style>{`
.ov299 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov299-title { font-weight: 600; }
.ov299-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov299-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov299-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov299-lit 5.0s infinite; }
.ov299-arr { color: var(--text-dim); }
.ov299-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov299-cap { grid-area: 1 / 1; opacity: 0; animation: ov299-cap 5.0s infinite; }
.ov299-goal { color: var(--primary); font-weight: 600; }
@keyframes ov299-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov299-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov299 .ov299-c, .ov299 .ov299-cap { animation: none; } .ov299 .ov299-cap { opacity: 0; } .ov299 .ov299-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov299-title">{"Bulls and cows hint"}</div>
      <div className="ov299-board">
          <div className="ov299-row"><span className="ov299-c" style={{ animationDelay: "-4.50s" }}>{"1"}</span><span className="ov299-c" style={{ animationDelay: "-4.00s" }}>{"8"}</span><span className="ov299-c" style={{ animationDelay: "-3.50s" }}>{"0"}</span><span className="ov299-c" style={{ animationDelay: "-3.00s" }}>{"7"}</span></div>
          <div className="ov299-row"><span className="ov299-c" style={{ animationDelay: "-2.50s" }}>{"1"}</span><span className="ov299-c" style={{ animationDelay: "-2.00s" }}>{"3"}</span><span className="ov299-c" style={{ animationDelay: "-1.50s" }}>{"0"}</span><span className="ov299-c" style={{ animationDelay: "-1.00s" }}>{"7"}</span></div>
      </div>
      <div className="ov299-caps">
        <span className="ov299-cap" style={{ animationDelay: "-0.00s" }}>{"Count exact matches as bulls"}</span>
        <span className="ov299-cap" style={{ animationDelay: "-3.33s" }}>{"Count other shared digits"}</span>
        <span className="ov299-cap" style={{ animationDelay: "-1.67s" }}>{"Format as xAyB"}</span>
      </div>
      <div className="ov299-goal">{"Goal: Hint string"}</div>
    </div>
  );
}
