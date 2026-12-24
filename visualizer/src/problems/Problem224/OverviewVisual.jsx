export default function OverviewVisual() {
  return (
    <div className="ov224" role="img" aria-label={"Evaluate with brackets"}>
      <style>{`
.ov224 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov224-title { font-weight: 600; }
.ov224-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov224-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov224-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov224-lit 4.5s infinite; }
.ov224-arr { color: var(--text-dim); }
.ov224-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov224-cap { grid-area: 1 / 1; opacity: 0; animation: ov224-cap 4.5s infinite; }
.ov224-goal { color: var(--primary); font-weight: 600; }
@keyframes ov224-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 8.89% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 9.89%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov224-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov224 .ov224-c, .ov224 .ov224-cap { animation: none; } .ov224 .ov224-cap { opacity: 0; } .ov224 .ov224-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov224-title">{"Evaluate with brackets"}</div>
      <div className="ov224-board">
          <div className="ov224-row"><span className="ov224-c" style={{ animationDelay: "-4.00s" }}>{"1"}</span><span className="ov224-c" style={{ animationDelay: "-3.50s" }}>{"+"}</span><span className="ov224-c" style={{ animationDelay: "-3.00s" }}>{"("}</span><span className="ov224-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov224-c" style={{ animationDelay: "-2.00s" }}>{"-"}</span><span className="ov224-c" style={{ animationDelay: "-1.50s" }}>{"3"}</span><span className="ov224-c" style={{ animationDelay: "-1.00s" }}>{")"}</span></div>
      </div>
      <div className="ov224-caps">
        <span className="ov224-cap" style={{ animationDelay: "-0.00s" }}>{"Read a number"}</span>
        <span className="ov224-cap" style={{ animationDelay: "-3.00s" }}>{"Track the sign"}</span>
        <span className="ov224-cap" style={{ animationDelay: "-1.50s" }}>{"Brackets save the sign"}</span>
      </div>
      <div className="ov224-goal">{"Goal: Expression value"}</div>
    </div>
  );
}
