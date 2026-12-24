export default function OverviewVisual() {
  return (
    <div className="ov227" role="img" aria-label={"Calculator with precedence"}>
      <style>{`
.ov227 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov227-title { font-weight: 600; }
.ov227-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov227-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov227-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov227-lit 4.0s infinite; }
.ov227-arr { color: var(--text-dim); }
.ov227-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov227-cap { grid-area: 1 / 1; opacity: 0; animation: ov227-cap 4.0s infinite; }
.ov227-goal { color: var(--primary); font-weight: 600; }
@keyframes ov227-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov227-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov227 .ov227-c, .ov227 .ov227-cap { animation: none; } .ov227 .ov227-cap { opacity: 0; } .ov227 .ov227-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov227-title">{"Calculator with precedence"}</div>
      <div className="ov227-board">
          <div className="ov227-row"><span className="ov227-c" style={{ animationDelay: "-3.50s" }}>{"3"}</span><span className="ov227-c" style={{ animationDelay: "-3.00s" }}>{"+"}</span><span className="ov227-c" style={{ animationDelay: "-2.50s" }}>{"2"}</span><span className="ov227-c" style={{ animationDelay: "-2.00s" }}>{"*"}</span><span className="ov227-c" style={{ animationDelay: "-1.50s" }}>{"2"}</span></div>
      </div>
      <div className="ov227-caps">
        <span className="ov227-cap" style={{ animationDelay: "-0.00s" }}>{"Multiply and divide first"}</span>
        <span className="ov227-cap" style={{ animationDelay: "-2.67s" }}>{"Add and subtract after"}</span>
        <span className="ov227-cap" style={{ animationDelay: "-1.33s" }}>{"Keep one pending sign"}</span>
      </div>
      <div className="ov227-goal">{"Goal: Expression value"}</div>
    </div>
  );
}
