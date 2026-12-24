export default function OverviewVisual() {
  return (
    <div className="ov357" role="img" aria-label={"Count unique-digit numbers"}>
      <style>{`
.ov357 { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 16px; color: var(--text); font-size: 14px; }
.ov357-title { font-weight: 600; }
.ov357-board { display: flex; flex-direction: column; gap: 6px; align-items: center; }
.ov357-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: center; }
.ov357-c { min-width: 34px; padding: 6px 8px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-family: ui-monospace, monospace; text-align: center; animation: ov357-lit 4.0s infinite; }
.ov357-arr { color: var(--text-dim); }
.ov357-caps { display: grid; justify-items: center; min-height: 1.5em; color: var(--text-dim); }
.ov357-cap { grid-area: 1 / 1; opacity: 0; animation: ov357-cap 4.0s infinite; }
.ov357-goal { color: var(--primary); font-weight: 600; }
@keyframes ov357-lit { 0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 10.0% { background: color-mix(in srgb, var(--primary) 40%, transparent); border-color: var(--primary); } 11.0%, 100% { background: var(--surface2); border-color: var(--border); } }
@keyframes ov357-cap { 0% { opacity: 1; } 30% { opacity: 1; } 34%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ov357 .ov357-c, .ov357 .ov357-cap { animation: none; } .ov357 .ov357-cap { opacity: 0; } .ov357 .ov357-cap:first-child { opacity: 1; } }
`}</style>
      <div className="ov357-title">{"Count unique-digit numbers"}</div>
      <div className="ov357-board">
          <div className="ov357-row"><span className="ov357-c" style={{ animationDelay: "-3.50s" }}>{"10"}</span><span className="ov357-c" style={{ animationDelay: "-3.00s" }}>{"91"}</span><span className="ov357-c" style={{ animationDelay: "-2.50s" }}>{"739"}</span></div>
      </div>
      <div className="ov357-caps">
        <span className="ov357-cap" style={{ animationDelay: "-0.00s" }}>{"Choose first digit"}</span>
        <span className="ov357-cap" style={{ animationDelay: "-2.67s" }}>{"Remove used digits"}</span>
        <span className="ov357-cap" style={{ animationDelay: "-1.33s" }}>{"Multiply choices per length"}</span>
      </div>
      <div className="ov357-goal">{"Goal: Count of unique-digit numbers"}</div>
    </div>
  );
}
