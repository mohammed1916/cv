export default function OverviewVisual() {
  return (
    <div className="ov306" role="img" aria-label={"Additive number check"}>
      <style>{`
.ov306 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov306-title { font-weight: 600; }
.ov306-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov306-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov306-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov306-lit 4.0s infinite; }
.ov306-arr { color: var(--text-dim); }
.ov306-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov306-cap { grid-area: 1 / 1; opacity: 0; animation: ov306-cap 4.0s infinite; }
.ov306-goal { color: var(--primary); font-weight: 600; }
@keyframes ov306-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov306-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov306 .ov306-c, .ov306 .ov306-cap { animation: none; } .ov306 .ov306-cap { opacity: 0; } .ov306 .ov306-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov306-title">{"Additive number check"}</div>
      <div className="ov306-board">
          <div className="ov306-row"><span className="ov306-c" style={{ animationDelay: "-3.50s" }}>{"1"}</span><span className="ov306-c" style={{ animationDelay: "-3.00s" }}>{"2"}</span><span className="ov306-c" style={{ animationDelay: "-2.50s" }}>{"3"}</span><span className="ov306-c" style={{ animationDelay: "-2.00s" }}>{"5"}</span><span className="ov306-c" style={{ animationDelay: "-1.50s" }}>{"8"}</span></div>
      </div>
      <div className="ov306-caps">
        <span className="ov306-cap" style={{ animationDelay: "-0.00s" }}>{"Pick first two numbers"}</span>
        <span className="ov306-cap" style={{ animationDelay: "-2.67s" }}>{"Predict the next sum"}</span>
        <span className="ov306-cap" style={{ animationDelay: "-1.33s" }}>{"Match the remaining digits"}</span>
      </div>
      <div className="ov306-goal">{"Goal: Valid additive sequence?"}</div>
    </div>
  );
}
